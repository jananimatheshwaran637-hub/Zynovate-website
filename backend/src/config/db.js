const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

// On Windows Node.js 18+, 'localhost' can resolve to IPv6 ::1 while MySQL listens on IPv4 127.0.0.1
const rawHost = (process.env.DB_HOST || '127.0.0.1').trim();
const dbHost = rawHost === 'localhost' ? '127.0.0.1' : rawHost;
const dbName = (process.env.DB_NAME || 'zynovate_db').trim();

const pool = mysql.createPool({
  host: dbHost,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: dbName,
  charset: 'utf8mb4',
  connectTimeout: 10000,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  multipleStatements: false,
});

async function testConnection() {
  const conn = await pool.getConnection();
  try {
    await conn.ping();
    console.log(`[DB] MySQL connected successfully to "${dbName}" at ${dbHost}:${process.env.DB_PORT || 3306}.`);
    return true;
  } finally {
    conn.release();
  }
}

async function ensureCoreTables() {
  await pool.execute(`
    CREATE TABLE IF NOT EXISTS service_enquiries (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      company_name VARCHAR(180) NOT NULL,
      email VARCHAR(160) NOT NULL,
      whatsapp_number VARCHAR(30) NOT NULL,
      service_required VARCHAR(160) NOT NULL,
      project_description TEXT NOT NULL,
      required_features TEXT NULL,
      budget VARCHAR(120) NULL,
      timeline VARCHAR(120) NULL,
      reference_website VARCHAR(255) NULL,
      preferred_contact_method ENUM('WhatsApp', 'Phone Call', 'Email') NOT NULL DEFAULT 'WhatsApp',
      status ENUM('New', 'Contacted', 'Converted', 'Closed') NOT NULL DEFAULT 'New',
      admin_notes TEXT NULL,
      ip_address VARCHAR(64) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_service_status (status),
      INDEX idx_service_created (created_at),
      INDEX idx_service_dedup (email, service_required, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS course_enquiries (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      email VARCHAR(160) NOT NULL,
      whatsapp_number VARCHAR(30) NOT NULL,
      city VARCHAR(120) NOT NULL,
      qualification VARCHAR(180) NOT NULL,
      interested_course VARCHAR(160) NOT NULL,
      preferred_learning_mode ENUM('Online', 'Offline', 'Hybrid') NOT NULL DEFAULT 'Online',
      duration_preference VARCHAR(120) NOT NULL,
      skill_level ENUM('Beginner', 'Intermediate', 'Advanced') NOT NULL DEFAULT 'Beginner',
      message TEXT NULL,
      status ENUM('New', 'Contacted', 'Converted', 'Closed') NOT NULL DEFAULT 'New',
      admin_notes TEXT NULL,
      ip_address VARCHAR(64) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_course_status (status),
      INDEX idx_course_created (created_at),
      INDEX idx_course_dedup (email, interested_course, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.execute(`
    CREATE TABLE IF NOT EXISTS promotional_videos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(180) NOT NULL,
      description TEXT NULL,
      category VARCHAR(80) NOT NULL DEFAULT 'AI Promo',
      video_type ENUM('youtube', 'upload') NOT NULL DEFAULT 'youtube',
      video_url VARCHAR(500) NOT NULL,
      thumbnail_url VARCHAR(500) NULL,
      duration_label VARCHAR(40) NULL,
      is_featured BOOLEAN DEFAULT FALSE,
      is_active BOOLEAN DEFAULT TRUE,
      display_order INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_promo_active_order (is_active, is_featured, display_order)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);
}

module.exports = { pool, testConnection, ensureCoreTables };
