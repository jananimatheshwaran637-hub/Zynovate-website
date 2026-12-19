const test = require('node:test');
const assert = require('node:assert');
const { collectServerProblems, validateAdminSeedEnv } = require('../src/config/env');

const goodProd = () => ({
  NODE_ENV: 'production',
  HOST: '127.0.0.1',
  PORT: '5000',
  DB_HOST: '127.0.0.1',
  DB_PORT: '3306',
  DB_USER: 'zynovate_user',
  DB_PASSWORD: 'x9!Qm2#Lr7vKp4Zt',
  DB_NAME: 'zynovate_db',
  JWT_SECRET: 'a'.repeat(20) + 'B'.repeat(20) + '1234',
  CORS_ORIGIN: 'https://zynovatetechnologies.com,https://www.zynovatetechnologies.com',
});

test('production: a complete, strong configuration passes', () => {
  assert.deepStrictEqual(collectServerProblems(goodProd()).errors, []);
});

test('production: missing/placeholder secrets are fatal', () => {
  const env = { ...goodProd(), JWT_SECRET: 'change_this_to_a_very_long_random_secret_key_for_zynovate', DB_PASSWORD: 'your_mysql_password' };
  const { errors } = collectServerProblems(env);
  assert.ok(errors.some((e) => e.startsWith('JWT_SECRET')));
  assert.ok(errors.some((e) => e.startsWith('DB_PASSWORD')));
});

test('production: short JWT secret, empty DB password, root user and wildcard CORS are rejected', () => {
  const { errors } = collectServerProblems({
    ...goodProd(), JWT_SECRET: 'short', DB_PASSWORD: '', DB_USER: 'root', CORS_ORIGIN: '*',
  });
  assert.ok(errors.some((e) => /JWT_SECRET must be at least 32/.test(e)));
  assert.ok(errors.some((e) => /DB_PASSWORD/.test(e)));
  assert.ok(errors.some((e) => /root/.test(e)));
  assert.ok(errors.some((e) => /CORS_ORIGIN must not contain/.test(e)));
});

test('production: TRUST_PROXY=true is rejected, loopback is fine', () => {
  assert.ok(collectServerProblems({ ...goodProd(), TRUST_PROXY: 'true' }).errors.some((e) => /TRUST_PROXY/.test(e)));
  assert.deepStrictEqual(collectServerProblems({ ...goodProd(), TRUST_PROXY: 'loopback' }).errors, []);
});

test('production: malformed CORS origin and DB_NAME are rejected', () => {
  const { errors } = collectServerProblems({ ...goodProd(), CORS_ORIGIN: 'https://a.com/path', DB_NAME: 'bad-name; DROP' });
  assert.ok(errors.some((e) => /CORS_ORIGIN entry/.test(e)));
  assert.ok(errors.some((e) => /DB_NAME/.test(e)));
});

test('development: placeholders only warn, they do not block startup', () => {
  const { errors, warnings } = collectServerProblems({
    NODE_ENV: 'development', JWT_SECRET: 'change_this_to_a_very_long_random_secret_key_for_zynovate', DB_PASSWORD: 'your_mysql_password',
    DB_HOST: '127.0.0.1', DB_USER: 'root', DB_NAME: 'zynovate_db',
  });
  assert.deepStrictEqual(errors, []);
  assert.ok(warnings.length >= 2);
});

test('admin seed: there is no default password or e-mail', () => {
  const { errors } = validateAdminSeedEnv({ NODE_ENV: 'production' });
  assert.ok(errors.some((e) => /ADMIN_EMAIL is required/.test(e)));
  assert.ok(errors.some((e) => /ADMIN_PASSWORD is required/.test(e)));
});

test('admin seed: the old default password and weak passwords are rejected in production', () => {
  const base = { NODE_ENV: 'production', ADMIN_EMAIL: 'owner@example.org' };
  assert.ok(validateAdminSeedEnv({ ...base, ADMIN_PASSWORD: 'ChangeMe@Zynovate2026!' }).errors.length);
  assert.ok(validateAdminSeedEnv({ ...base, ADMIN_PASSWORD: 'short1!' }).errors.length);
  assert.ok(validateAdminSeedEnv({ ...base, ADMIN_PASSWORD: 'alllowercaseletters' }).errors.length);
  assert.ok(validateAdminSeedEnv({ ...base, ADMIN_PASSWORD: 'Owner-Password-123!' }).errors.length, 'contains e-mail name');
  assert.ok(validateAdminSeedEnv({ NODE_ENV: 'production', ADMIN_EMAIL: 'not-an-email', ADMIN_PASSWORD: 'Str0ng!Passw0rd#42' }).errors.length);
});

test('admin seed: a strong password with a valid e-mail passes', () => {
  const { errors, admin } = validateAdminSeedEnv({
    NODE_ENV: 'production', ADMIN_NAME: 'Site Owner', ADMIN_EMAIL: 'Owner@Example.org', ADMIN_PASSWORD: 'Str0ng!Passw0rd#42',
  });
  assert.deepStrictEqual(errors, []);
  assert.strictEqual(admin.email, 'owner@example.org');
});

test('production: binding beyond loopback only warns (it does not block startup)', () => {
  const { errors, warnings } = collectServerProblems({ ...goodProd(), HOST: '0.0.0.0' });
  assert.deepStrictEqual(errors, []);
  assert.ok(warnings.some((w) => /HOST=0\.0\.0\.0/.test(w)));
});
