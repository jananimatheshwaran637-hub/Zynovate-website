const path = require('path');
// Loads backend/.env (must come before anything that reads process.env) and validates it.
const { validateEnv, getConfig } = require('./config/env');

validateEnv();
const config = getConfig();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { pool, testConnection, ensureCoreTables, closePool } = require('./config/db');
const { apiLimiter } = require('./middleware/rateLimit');

const authRoutes = require('./routes/authRoutes');
const publicRoutes = require('./routes/publicRoutes');
const enquiryRoutes = require('./routes/enquiryRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const { isProduction } = config;

app.disable('x-powered-by');

// Behind the local Nginx reverse proxy only the loopback hop is trusted, so req.ip (used for
// rate limiting and stored with enquiries) is the real client address and cannot be spoofed
// through a client-supplied X-Forwarded-For header.
if (config.trustProxy !== false) app.set('trust proxy', config.trustProxy);

// ------------------------------------------------------------------ security headers & CORS
app.use(
  helmet({
    // This process only serves JSON and uploaded media, never HTML pages.
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'none'"],
        baseUri: ["'none'"],
        formAction: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
    // TLS terminates at Nginx, which owns the HSTS header (so a shared server never gets an
    // accidental includeSubDomains from this app).
    strictTransportSecurity: false,
    // Production serves the SPA and /uploads from the same site; development talks cross-origin.
    crossOriginResourcePolicy: { policy: isProduction ? 'same-site' : 'cross-origin' },
  })
);

const allowAnyOrigin = !isProduction && config.allowedOrigins.includes('*');
app.use(
  cors({
    origin(origin, callback) {
      // No Origin header: same-origin navigation, curl, uptime checks, server-to-server.
      if (!origin) return callback(null, true);
      return callback(null, allowAnyOrigin || config.allowedOrigins.includes(origin));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600,
  })
);

let shuttingDown = false;
app.use((_req, res, next) => {
  if (shuttingDown) res.setHeader('Connection', 'close');
  next();
});

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));

// ------------------------------------------------------------------ static uploads
// In production Nginx serves /uploads directly from backend/uploads; this is the fallback
// (and the development path). Files are never listed or executed, and uploaded SVGs are
// sandboxed so that opening one directly cannot run script.
app.use(
  '/uploads',
  express.static(path.join(__dirname, '../uploads'), {
    dotfiles: 'ignore',
    index: false,
    redirect: false,
    maxAge: isProduction ? '30d' : 0,
    setHeaders(res) {
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; sandbox");
    },
  })
);

// ------------------------------------------------------------------ health check
const DB_CHECK_TIMEOUT_MS = 3000;

async function databaseIsReachable() {
  let timer;
  try {
    await Promise.race([
      pool.query('SELECT 1'),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), DB_CHECK_TIMEOUT_MS);
      }),
    ]);
    return true;
  } catch (err) {
    console.error('[HEALTH] Database check failed:', err.code || err.message);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

// Intentionally minimal: no versions, hostnames, env names, error codes or stack traces.
app.get('/api/health', async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const dbOk = await databaseIsReachable();
  return res.status(dbOk ? 200 : 503).json({
    status: dbOk ? 'ok' : 'degraded',
    database: dbOk ? 'connected' : 'disconnected',
    service: 'Zynovate Technologies API',
    timestamp: new Date().toISOString(),
  });
});

// ------------------------------------------------------------------ API routes
app.use('/api', apiLimiter);
app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/admin', adminRoutes);

app.use('/api', (_req, res) => res.status(404).json({ error: 'Resource not found.' }));
app.use((_req, res) => res.status(404).type('text/plain').send('Not found'));

// ------------------------------------------------------------------ error handling
const DB_UNAVAILABLE_CODES = ['ECONNREFUSED', 'ETIMEDOUT', 'PROTOCOL_CONNECTION_LOST', 'ER_CON_COUNT_ERROR', 'ECONNRESET'];
const DB_BAD_VALUE_CODES = ['ER_DATA_TOO_LONG', 'ER_TRUNCATED_WRONG_VALUE', 'ER_WARN_DATA_OUT_OF_RANGE', 'ER_BAD_NULL_ERROR', 'ER_TRUNCATED_WRONG_VALUE_FOR_FIELD'];

const MULTER_MESSAGES = {
  LIMIT_FILE_SIZE: 'The uploaded file is too large.',
  LIMIT_FILE_COUNT: 'Too many files were uploaded.',
  LIMIT_UNEXPECTED_FILE: 'Unexpected upload field.',
  LIMIT_PART_COUNT: 'The upload contains too many parts.',
  LIMIT_FIELD_KEY: 'A form field name is too long.',
  LIMIT_FIELD_VALUE: 'A form field value is too long.',
  LIMIT_FIELD_COUNT: 'The form contains too many fields.',
};

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  // Full detail goes to the server log (PM2) only — never to the client. Query strings are
  // omitted because they can contain personal data (search terms, e-mail addresses).
  console.error('[API ERROR]', req.method, req.originalUrl.split('?')[0], err.code || err.type || '', err.stack || err.message);

  if (DB_UNAVAILABLE_CODES.includes(err.code) || err.code === 'ER_ACCESS_DENIED_ERROR') {
    return res.status(503).json({
      error: isProduction
        ? 'Service temporarily unavailable. Please try again shortly.'
        : 'Unable to connect to the database. Check that MySQL is running and DB_* values in backend/.env are correct.',
    });
  }
  if (err.code === 'ER_BAD_DB_ERROR' || err.code === 'ER_NO_SUCH_TABLE') {
    return res.status(503).json({
      error: isProduction
        ? 'Service temporarily unavailable. Please try again shortly.'
        : 'Database schema is not initialized yet. Run "npm run setup" in the backend folder.',
    });
  }
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'A record with the same unique value already exists.' });
  }
  if (DB_BAD_VALUE_CODES.includes(err.code)) {
    return res.status(400).json({ error: 'One of the submitted values is missing, invalid or too long.' });
  }
  if (err.name === 'MulterError') {
    const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
    return res.status(status).json({ error: `File upload error: ${MULTER_MESSAGES[err.code] || 'Invalid upload.'}` });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request body is too large.' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed request body.' });
  }

  const status = Number(err.status || err.statusCode);
  if (status >= 400 && status < 500 && err.expose) {
    return res.status(status).json({ error: err.message });
  }
  return res.status(500).json({ error: isProduction ? 'Internal server error.' : err.message || 'Internal server error.' });
});

// ------------------------------------------------------------------ lifecycle
const SHUTDOWN_TIMEOUT_MS = 10000;
let server;

async function shutdown(reason, exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(`[SERVER] ${reason} received — shutting down gracefully...`);

  const forceTimer = setTimeout(() => {
    console.error('[SERVER] Graceful shutdown timed out; forcing exit.');
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS);
  forceTimer.unref();

  try {
    if (server) {
      await new Promise((resolve) => {
        server.close(() => resolve()); // stop accepting new connections, let in-flight requests finish
        if (typeof server.closeIdleConnections === 'function') server.closeIdleConnections();
      });
    }
    await closePool();
    console.log('[SERVER] HTTP server and MySQL connection pool closed.');
    process.exit(exitCode);
  } catch (err) {
    console.error('[SERVER] Error during shutdown:', err.message);
    process.exit(1);
  }
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

process.on('unhandledRejection', (reason) => {
  console.error('[UNHANDLED REJECTION]', reason);
});

// After an uncaught exception the process state is unknown: finish gracefully, then let PM2 restart us.
process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err);
  shutdown('uncaughtException', 1);
});

async function start() {
  try {
    await testConnection();
    if (!isProduction || process.env.DB_AUTO_CREATE_TABLES === 'true') {
      await ensureCoreTables();
    }
  } catch (err) {
    // Keep serving: /api/health reports "degraded" and requests recover once MySQL is back.
    console.warn('[DB WARNING] Could not reach MySQL yet:', err.code || '', err.message);
  }

  server = app.listen(config.port, config.host, () => {
    console.log(
      `[SERVER] Zynovate Technologies API listening on http://${config.host}:${config.port} (${isProduction ? 'production' : 'development'})`
    );
  });

  server.on('error', (err) => {
    console.error(
      err.code === 'EADDRINUSE'
        ? `[SERVER] ${config.host}:${config.port} is already in use. Choose a free PORT in backend/.env.`
        : `[SERVER] Failed to start: ${err.message}`
    );
    process.exit(1);
  });

  // Nginx keeps upstream connections alive; Node's 5 s default would race with it and cause sporadic 502s.
  server.keepAliveTimeout = 65 * 1000;
  server.headersTimeout = 66 * 1000;
  server.requestTimeout = 10 * 60 * 1000; // allows slow 100 MB admin video uploads
}

start();
