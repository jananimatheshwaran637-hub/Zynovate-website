/**
 * Central environment loading + validation.
 *
 * - Loads backend/.env (never committed) exactly once.
 * - `validateEnv()` fails fast in production when a required variable is missing
 *   or still holds an insecure placeholder/default value.
 * - In development the checks are relaxed (warnings only) so local setup keeps working.
 */
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const PRODUCTION_ORIGINS = [
  'https://zynovatetechnologies.com',
  'https://www.zynovatetechnologies.com',
];

const DEV_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
];

// Values that ship in .env.example / old docs and must never run in production.
const INSECURE_JWT_SECRETS = [
  'change_this_to_a_very_long_random_secret_key_for_zynovate',
  'changeme',
  'change_me',
  'secret',
  'jwt_secret',
  'your_jwt_secret',
];
const INSECURE_DB_PASSWORDS = ['', 'your_mysql_password', 'password', 'root', 'admin', 'changeme', '123456'];
const INSECURE_ADMIN_PASSWORDS = [
  'changeme@zynovate2026!',
  'changeme',
  'password',
  'admin',
  'admin123',
  'password123',
  'zynovate123',
];

const isProduction = () => (process.env.NODE_ENV || '').trim().toLowerCase() === 'production';

const str = (name, fallback = '') => {
  const value = process.env[name];
  return value === undefined || value === null ? fallback : String(value).trim();
};

const parseList = (value) =>
  String(value || '')
    .split(',')
    .map((v) => v.trim().replace(/\/+$/, ''))
    .filter(Boolean);

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 160;

/**
 * Returns the list of problems with the current environment for the server process.
 * `{ errors, warnings }` — errors abort startup in production.
 */
function collectServerProblems(env = process.env) {
  const errors = [];
  const warnings = [];
  const prod = (env.NODE_ENV || '').trim().toLowerCase() === 'production';
  const get = (name) => (env[name] === undefined ? '' : String(env[name]).trim());
  const report = (message) => (prod ? errors : warnings).push(message);

  const port = get('PORT');
  if (port && (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535)) {
    errors.push('PORT must be an integer between 1 and 65535.');
  }

  const host = get('HOST');
  if (prod && host && !['127.0.0.1', '::1', 'localhost'].includes(host)) {
    warnings.push(`HOST=${host} exposes the API beyond the local machine; behind Nginx it should be 127.0.0.1.`);
  }

  const dbPort = get('DB_PORT');
  if (dbPort && (!/^\d+$/.test(dbPort) || Number(dbPort) < 1 || Number(dbPort) > 65535)) {
    errors.push('DB_PORT must be an integer between 1 and 65535.');
  }

  // ---- JWT ----
  const jwtSecret = get('JWT_SECRET');
  if (!jwtSecret) {
    report('JWT_SECRET is not set.');
  } else {
    if (INSECURE_JWT_SECRETS.includes(jwtSecret.toLowerCase())) {
      report('JWT_SECRET is still an insecure placeholder value.');
    }
    if (jwtSecret.length < 32) {
      report('JWT_SECRET must be at least 32 characters (use 64+ random characters).');
    }
  }

  // ---- Database ----
  for (const name of ['DB_HOST', 'DB_USER', 'DB_NAME']) {
    if (!get(name)) report(`${name} is not set.`);
  }
  if (!/^[A-Za-z0-9_]+$/.test(get('DB_NAME') || 'zynovate_db')) {
    errors.push('DB_NAME may only contain letters, numbers and underscores.');
  }
  if (prod && get('DB_USER').toLowerCase() === 'root') {
    errors.push('DB_USER must not be "root" in production. Use a dedicated least-privilege MySQL user.');
  }
  if (INSECURE_DB_PASSWORDS.includes(get('DB_PASSWORD').toLowerCase())) {
    report('DB_PASSWORD is empty or an insecure placeholder.');
  }

  // ---- Reverse proxy ----
  if (prod && get('TRUST_PROXY').toLowerCase() === 'true') {
    errors.push('TRUST_PROXY=true trusts every client-supplied X-Forwarded-For header. Use "loopback" (default) or a hop count.');
  }

  // ---- CORS ----
  const corsOrigins = parseList(get('CORS_ORIGIN'));
  if (prod && corsOrigins.includes('*')) {
    errors.push('CORS_ORIGIN must not contain "*" in production.');
  }
  for (const origin of corsOrigins) {
    if (origin !== '*' && !/^https?:\/\/[^\s/]+$/i.test(origin)) {
      errors.push(`CORS_ORIGIN entry "${origin}" is not a valid origin (expected e.g. https://example.com, no path).`);
    }
  }

  return { errors, warnings };
}

/**
 * Validate the environment for the API server. Exits the process (code 1) in
 * production when something is wrong; only prints warnings in development.
 */
function validateEnv({ exitOnError = true } = {}) {
  const { errors, warnings } = collectServerProblems();

  for (const w of warnings) console.warn(`[ENV WARNING] ${w} (acceptable in development only)`);

  if (errors.length) {
    console.error('[ENV ERROR] Refusing to start — fix the following in backend/.env:');
    for (const e of errors) console.error(`  - ${e}`);
    if (exitOnError) process.exit(1);
    const err = new Error('Invalid environment configuration.');
    err.details = errors;
    throw err;
  }

  // Development convenience: never run with an undefined secret (jwt.sign would throw on login).
  if (!process.env.JWT_SECRET) {
    process.env.JWT_SECRET = require('crypto').randomBytes(48).toString('hex');
    console.warn('[ENV WARNING] Using a temporary random JWT_SECRET; admin sessions reset on every restart.');
  }
  return { errors, warnings };
}

/**
 * Validate admin-seed variables. Required (and checked strictly) whenever the
 * initial admin account has to be created. There is deliberately NO default password.
 */
function validateAdminSeedEnv(env = process.env) {
  const errors = [];
  const prod = (env.NODE_ENV || '').trim().toLowerCase() === 'production';
  const name = (env.ADMIN_NAME || '').trim() || 'Zynovate Admin';
  const email = (env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = env.ADMIN_PASSWORD === undefined ? '' : String(env.ADMIN_PASSWORD);

  if (!email) errors.push('ADMIN_EMAIL is required to create the first admin account.');
  else if (!isValidEmail(email)) errors.push('ADMIN_EMAIL is not a valid email address.');

  if (!password) {
    errors.push('ADMIN_PASSWORD is required to create the first admin account (there is no default password).');
  } else {
    if (INSECURE_ADMIN_PASSWORDS.includes(password.toLowerCase())) {
      errors.push('ADMIN_PASSWORD is a known default/placeholder password. Choose a unique one.');
    }
    const minLength = prod ? 12 : 8;
    if (password.length < minLength) errors.push(`ADMIN_PASSWORD must be at least ${minLength} characters.`);
    if (password.length > 72) errors.push('ADMIN_PASSWORD must be at most 72 characters (bcrypt limit).');
    if (prod) {
      const classes = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((rx) => rx.test(password)).length;
      if (classes < 3) {
        errors.push('ADMIN_PASSWORD must mix at least 3 of: lowercase, uppercase, digits, symbols.');
      }
      const local = email.split('@')[0];
      if (local && local.length >= 4 && password.toLowerCase().includes(local)) {
        errors.push('ADMIN_PASSWORD must not contain the ADMIN_EMAIL name.');
      }
    }
  }
  return { errors, admin: { name, email, password } };
}

function getConfig() {
  const prod = isProduction();
  const trustProxy = str('TRUST_PROXY', prod ? 'loopback' : 'false');
  const allowedOrigins = Array.from(
    new Set([
      ...(prod ? PRODUCTION_ORIGINS : DEV_ORIGINS),
      ...parseList(str('CORS_ORIGIN')),
    ])
  );

  return {
    isProduction: prod,
    // 127.0.0.1 by default: in production only the local Nginx reverse proxy may reach Node.
    host: str('HOST', '127.0.0.1'),
    port: Number(str('PORT', '5000')),
    trustProxy:
      trustProxy === 'true' ? true
        : trustProxy === 'false' ? false
          : /^\d+$/.test(trustProxy) ? Number(trustProxy)
            : trustProxy,
    allowedOrigins,
  };
}

module.exports = {
  PRODUCTION_ORIGINS,
  isProduction,
  getConfig,
  validateEnv,
  validateAdminSeedEnv,
  collectServerProblems,
};
