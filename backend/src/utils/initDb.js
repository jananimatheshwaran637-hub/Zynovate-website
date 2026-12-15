const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

async function initDatabase() {
  const rawHost = (process.env.DB_HOST || '127.0.0.1').trim();
  const dbHost = rawHost === 'localhost' ? '127.0.0.1' : rawHost;
  const dbName = (process.env.DB_NAME || 'zynovate_db').replace(/[^a-zA-Z0-9_]/g, '');
  const schemaPath = path.resolve(__dirname, '../../../database/schema.sql');

  if (!fs.existsSync(schemaPath)) {
    throw new Error(`Schema file not found at ${schemaPath}`);
  }

  let sql = fs.readFileSync(schemaPath, 'utf8');
  if (dbName && dbName !== 'zynovate_db') {
    sql = sql.replace(/\bzynovate_db\b/g, dbName);
  }

  const connection = await mysql.createConnection({
    host: dbHost,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
    charset: 'utf8mb4',
  });

  try {
    console.log(`[DB:INIT] Applying schema to MySQL database "${dbName}" at ${dbHost}...`);
    await connection.query(sql);
    console.log(`[DB:INIT] Database "${dbName}" and all tables initialized successfully.`);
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
