/**
 * Database initialisation — SAFE TO RE-RUN.
 *
 * Applies database/schema.sql, which contains only `CREATE TABLE IF NOT EXISTS` statements.
 * It never drops, truncates, alters or deletes anything, so existing rows are preserved.
 *
 * Only the database named by DB_NAME is ever touched:
 *  - Production (NODE_ENV=production): the database must already exist (it is created by the
 *    MySQL administrator). The script connects straight to it and does NOT run CREATE DATABASE.
 *  - Development: `CREATE DATABASE IF NOT EXISTS` is run for convenience.
 */
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const { isProduction, collectServerProblems } = require('../config/env'); // also loads backend/.env

const SCHEMA_PATH = path.resolve(__dirname, '../../../database/schema.sql');

/** Remove the CREATE DATABASE / USE statements from schema.sql; the target DB comes from DB_NAME. */
function tableStatementsOnly(sql) {
  return sql
    .replace(/^\s*CREATE\s+DATABASE[\s\S]*?;\s*$/gim, '')
    .replace(/^\s*USE\s+[^;]+;\s*$/gim, '');
}

async function initDatabase() {
  const problems = collectServerProblems();
  if (problems.errors.length) {
    throw new Error(`Invalid environment: ${problems.errors.join(' ')}`);
  }

  const rawHost = (process.env.DB_HOST || '127.0.0.1').trim();
  const dbHost = rawHost === 'localhost' ? '127.0.0.1' : rawHost;
  const dbName = (process.env.DB_NAME || 'zynovate_db').trim();
  if (!/^[A-Za-z0-9_]+$/.test(dbName)) {
    throw new Error('DB_NAME may only contain letters, numbers and underscores.');
  }
  if (!fs.existsSync(SCHEMA_PATH)) {
    throw new Error(`Schema file not found at ${SCHEMA_PATH}`);
  }

  const tableSql = tableStatementsOnly(fs.readFileSync(SCHEMA_PATH, 'utf8'));
  // Allow-list guard: every statement must be CREATE TABLE IF NOT EXISTS (so no DROP/TRUNCATE/ALTER/DELETE).
  const statements = tableSql
    .replace(/^\s*--.*$/gm, '')
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);
  if (!statements.length || !statements.every((s) => /^CREATE\s+TABLE\s+IF\s+NOT\s+EXISTS\s/i.test(s))) {
    throw new Error('Refusing to run: schema.sql may only contain CREATE TABLE IF NOT EXISTS statements.');
  }

  const base = {
    host: dbHost,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || (isProduction() ? '' : 'root'),
    password: process.env.DB_PASSWORD || '',
    charset: 'utf8mb4',
  };

  if (!isProduction()) {
    const admin = await mysql.createConnection(base);
    try {
      await admin.query(
        `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
      );
    } finally {
      await admin.end();
    }
  }

  const connection = await mysql.createConnection({ ...base, database: dbName, multipleStatements: true });
  try {
    const [before] = await connection.query('SHOW TABLES');
    console.log(`[DB:INIT] Applying schema to database "${dbName}" at ${dbHost} (${before.length} tables present).`);
    await connection.query(tableSql);
    const [after] = await connection.query('SHOW TABLES');
    const created = after.length - before.length;
    console.log(
      `[DB:INIT] Done. ${after.length} tables in "${dbName}" (${created} newly created, existing tables and data untouched).`
    );
  } finally {
    await connection.end();
  }
}

initDatabase()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('[DB:INIT ERROR]', err.code || '', err.message);
    process.exit(1);
  });
