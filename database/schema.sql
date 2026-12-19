-- ZYNOVATE TECHNOLOGIES - SQL Schema (MySQL 8+)
--
-- Normally applied with `npm run db:init` (backend), which only ever runs the CREATE TABLE IF NOT EXISTS
-- statements below against the database named by DB_NAME. It skips the CREATE DATABASE / USE lines, so
-- on the production server (where zynovate_db already exists) no database is created or switched.
-- Every statement is idempotent: no DROP, TRUNCATE, ALTER or DELETE. Safe to re-run; data is preserved.
-- Do not pipe this file into mysql manually on a shared server unless zynovate_db is the intended target.
CREATE DATABASE IF NOT EXISTS zynovate_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE zynovate_db;

CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('super_admin', 'admin') NOT NULL DEFAULT 'admin',
  last_login_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  slug VARCHAR(180) NOT NULL UNIQUE,
  category VARCHAR(120) NOT NULL,
  icon_key VARCHAR(80) DEFAULT 'code',
  icon_url VARCHAR(255) NULL,
  short_description TEXT NOT NULL,
  duration VARCHAR(120) NOT NULL DEFAULT 'Configurable — Contact for Batch Schedule',
  fees VARCHAR(120) DEFAULT 'Configurable — Contact for Fee Structure',
  learning_mode VARCHAR(120) DEFAULT 'Online / Classroom (Configurable)',
  level VARCHAR(80) DEFAULT 'Beginner to Advanced',
  syllabus_json JSON NOT NULL,
  technologies_json JSON NULL,
  projects_json JSON NULL,
  skills_json JSON NULL,
  career_opportunities_json JSON NULL,
  outcomes_json JSON NOT NULL,
  is_featured BOOLEAN DEFAULT TRUE,
  is_active BOOLEAN DEFAULT TRUE,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  slug VARCHAR(180) NOT NULL UNIQUE,
  category VARCHAR(120) NOT NULL DEFAULT 'Web Development',
  icon_key VARCHAR(80) DEFAULT 'globe',
  icon_url VARCHAR(255) NULL,
  image_url VARCHAR(255) NULL,
  overview TEXT NULL,
  description TEXT NOT NULL,
  features_json JSON NOT NULL,
  benefits_json JSON NULL,
  technologies_json JSON NOT NULL,
  process_json JSON NULL,
  deliverables_json JSON NULL,
  starting_price VARCHAR(120) NULL,
  is_active BOOLEAN DEFAULT TRUE,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  image_url VARCHAR(255) NULL,
  technologies_json JSON NOT NULL,
  category VARCHAR(120) NOT NULL,
  live_demo_url VARCHAR(255) NULL,
  project_value_inr DECIMAL(12, 2) DEFAULT 0,
  status ENUM('Completed', 'In Progress', 'Featured') DEFAULT 'Completed',
  is_highlighted BOOLEAN DEFAULT FALSE,
  display_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS achievements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  metric_key VARCHAR(80) NOT NULL UNIQUE,
  label VARCHAR(140) NOT NULL,
  numeric_value DECIMAL(12, 2) NOT NULL DEFAULT 0,
  prefix VARCHAR(20) DEFAULT '',
  suffix VARCHAR(30) DEFAULT '',
  description VARCHAR(255) NULL,
  icon_key VARCHAR(60) DEFAULT 'award',
  is_primary BOOLEAN DEFAULT TRUE,
  display_order INT DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS website_settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(120) NOT NULL UNIQUE,
  setting_value TEXT NOT NULL,
  category VARCHAR(80) DEFAULT 'general',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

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
);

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
);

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
);

CREATE TABLE IF NOT EXISTS media_assets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  asset_key VARCHAR(100) NULL,
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  file_size_bytes BIGINT DEFAULT 0,
  media_type ENUM('image', 'video', 'document') NOT NULL DEFAULT 'image',
  uploaded_by INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_media_admin FOREIGN KEY (uploaded_by) REFERENCES admin_users(id) ON DELETE SET NULL
);
