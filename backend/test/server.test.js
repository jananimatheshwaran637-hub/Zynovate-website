// Boots the real server in production mode with an unreachable database to prove that
// startup validation, minimal /api/health, error hygiene and graceful shutdown work.
const test = require('node:test');
const assert = require('node:assert');
const http = require('http');
const net = require('net');
const path = require('path');
const { spawn } = require('child_process');

const freePort = () =>
  new Promise((resolve) => {
    const s = net.createServer().listen(0, '127.0.0.1', () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });

const get = (port, urlPath, headers = {}) =>
  new Promise((resolve, reject) => {
    http
      .get({ host: '127.0.0.1', port, path: urlPath, headers }, (res) => {
        let body = '';
        res.on('data', (c) => (body += c));
        res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
      })
      .on('error', reject);
  });

const SERVER = path.join(__dirname, '../src/server.js');
const prodEnv = (port, dbPort) => ({
  PATH: process.env.PATH,
  NODE_ENV: 'production',
  HOST: '127.0.0.1',
  PORT: String(port),
  DB_HOST: '127.0.0.1',
  DB_PORT: String(dbPort),
  DB_USER: 'zynovate_user',
  DB_PASSWORD: 'x9!Qm2#Lr7vKp4Zt',
  DB_NAME: 'zynovate_db',
  JWT_SECRET: 'q'.repeat(40) + 'Z9',
});

const boot = (env) =>
  new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [SERVER], { env, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    const onData = (d) => {
      out += d;
      if (/listening on/.test(out)) resolve({ child, out: () => out });
    };
    child.stdout.on('data', onData);
    child.stderr.on('data', (d) => (out += d));
    child.on('exit', (code) => reject(new Error(`exited early (${code}): ${out}`)));
    setTimeout(() => reject(new Error(`timeout: ${out}`)), 15000).unref();
  });

test('production refuses to start with insecure configuration', async () => {
  const port = await freePort();
  const env = { ...prodEnv(port, 1), JWT_SECRET: 'change_this_to_a_very_long_random_secret_key_for_zynovate', DB_PASSWORD: '' };
  const result = await new Promise((resolve) => {
    const child = spawn(process.execPath, [SERVER], { env, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    child.on('exit', (code) => resolve({ code, out }));
  });
  assert.strictEqual(result.code, 1);
  assert.match(result.out, /JWT_SECRET/);
  assert.match(result.out, /DB_PASSWORD/);
});

test('server binds to loopback, hides internals, and shuts down gracefully', async () => {
  const port = await freePort();
  const { child, out } = await boot(prodEnv(port, 1)); // MySQL port 1 => unreachable
  try {
    assert.match(out(), new RegExp(`http://127\\.0\\.0\\.1:${port} \\(production\\)`));

    const health = await get(port, '/api/health');
    assert.strictEqual(health.status, 503);
    const body = JSON.parse(health.body);
    assert.deepStrictEqual(Object.keys(body).sort(), ['database', 'service', 'status', 'timestamp']);
    assert.strictEqual(body.database, 'disconnected');
    assert.doesNotMatch(health.body, /ECONN|\.env|password|mysql|stack|127\.0\.0\.1/i);
    assert.strictEqual(health.headers['cache-control'], 'no-store');
    assert.strictEqual(health.headers['x-powered-by'], undefined);
    assert.ok(health.headers['x-content-type-options']);

    // Unknown API route => JSON 404 without framework fingerprints.
    const nf = await get(port, '/api/does-not-exist');
    assert.strictEqual(nf.status, 404);
    assert.deepStrictEqual(JSON.parse(nf.body), { error: 'Resource not found.' });

    // DB down: a data endpoint returns a generic 503 (no hostnames, codes or SQL).
    const boot503 = await get(port, '/api/public/bootstrap');
    assert.strictEqual(boot503.status, 503);
    assert.doesNotMatch(boot503.body, /ECONN|mysql|127\.0\.0\.1|3306|npm run|\.env|at \w+/i);

    // Malformed JSON never leaks parser internals.
    const bad = await new Promise((resolve, reject) => {
      const req = http.request({ host: '127.0.0.1', port, path: '/api/auth/login', method: 'POST', headers: { 'Content-Type': 'application/json' } }, (res) => {
        let b = '';
        res.on('data', (c) => (b += c));
        res.on('end', () => resolve({ status: res.statusCode, body: b }));
      });
      req.on('error', reject);
      req.end('{"email": ');
    });
    assert.strictEqual(bad.status, 400);
    assert.deepStrictEqual(JSON.parse(bad.body), { error: 'Malformed request body.' });

    // Admin routes require authentication.
    assert.strictEqual((await get(port, '/api/admin/settings')).status, 401);

    // CORS: production origins allowed, random origins and localhost dev origins are not.
    const okOrigin = await get(port, '/api/health', { Origin: 'https://zynovatetechnologies.com' });
    assert.strictEqual(okOrigin.headers['access-control-allow-origin'], 'https://zynovatetechnologies.com');
    const wwwOrigin = await get(port, '/api/health', { Origin: 'https://www.zynovatetechnologies.com' });
    assert.strictEqual(wwwOrigin.headers['access-control-allow-origin'], 'https://www.zynovatetechnologies.com');
    const evil = await get(port, '/api/health', { Origin: 'https://evil.example' });
    assert.strictEqual(evil.headers['access-control-allow-origin'], undefined);
    const dev = await get(port, '/api/health', { Origin: 'http://localhost:5173' });
    assert.strictEqual(dev.headers['access-control-allow-origin'], undefined);

    // Uploads: dotfiles and directory listings are never served.
    assert.strictEqual((await get(port, '/uploads/images/.gitkeep')).status, 404);
    assert.strictEqual((await get(port, '/uploads/images/')).status, 404);
  } finally {
    child.removeAllListeners('exit');
    const exited = new Promise((resolve) => child.on('exit', (code, signal) => resolve({ code, signal })));
    child.kill('SIGTERM');
    const { code } = await exited;
    assert.strictEqual(code, 0, 'SIGTERM should trigger a clean exit(0)');
    assert.match(out(), /shutting down gracefully/);
    assert.match(out(), /HTTP server and MySQL connection pool closed/);
  }
});

test('client IP behind the proxy: only loopback X-Forwarded-For hops are trusted', async () => {
  const port = await freePort();
  const { child } = await boot(prodEnv(port, 1));
  try {
    // Hammer the login limiter from "different" spoofed addresses: the limiter must still key on
    // the real socket peer (127.0.0.1 is trusted => rightmost non-trusted XFF entry is used),
    // so rotating the LEFT-most (client controlled) value must not reset the counter.
    let limited = 0;
    for (let i = 0; i < 20; i++) {
      const res = await new Promise((resolve, reject) => {
        const req = http.request({ host: '127.0.0.1', port, path: '/api/auth/login', method: 'POST',
          headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': `10.0.0.${i}, 203.0.113.7` } }, (r) => {
          r.resume();
          r.on('end', () => resolve(r.statusCode));
        });
        req.on('error', reject);
        req.end('{}');
      });
      if (res === 429) limited += 1;
    }
    assert.ok(limited >= 4, `expected the 15/15min login limiter to trigger despite spoofed XFF prefix (got ${limited})`);
  } finally {
    child.kill('SIGTERM');
  }
});
