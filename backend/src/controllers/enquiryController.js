const { validationResult } = require('express-validator');
const { pool } = require('../config/db');
const { toCsv } = require('../utils/csvExport');

const ALLOWED_STATUSES = ['New', 'Contacted', 'Converted', 'Closed'];
const DUPLICATE_WINDOW_MINUTES = 10;

const normalizePhone = (phone) => String(phone || '').replace(/\D/g, '');

exports.submitServiceEnquiry = async (req, res, next) => {
  try {
    if (req.body.website_hp) return res.status(200).json({ message: 'Received.' });

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg, errors: errors.array() });
    }

    const {
      full_name, company_name, email, whatsapp_number, service_required,
      project_description, required_features = '', budget = '', timeline = '',
      reference_website = '', preferred_contact_method = 'WhatsApp',
    } = req.body;

    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = whatsapp_number.trim();
    const digitsPhone = normalizePhone(cleanPhone);
    const cleanService = service_required.trim();

    const [existing] = await pool.execute(
      `SELECT id FROM service_enquiries
       WHERE service_required = ?
         AND (
           LOWER(email) = ?
           OR REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(whatsapp_number, ' ', ''), '-', ''), '+', ''), '(', ''), ')', '') = ?
         )
         AND created_at >= DATE_SUB(NOW(), INTERVAL 10 MINUTE)
       LIMIT 1`,
      [cleanService, cleanEmail, digitsPhone]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        duplicate: true,
        existingId: existing[0].id,
        error: `We have already received your quote request for "${cleanService}" (Ref #ZYN-SRV-${existing[0].id}). Our team will reach out shortly.`,
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO service_enquiries
       (full_name, company_name, email, whatsapp_number, service_required, project_description, required_features, budget, timeline, reference_website, preferred_contact_method, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        full_name.trim(),
        company_name.trim(),
        cleanEmail,
        cleanPhone,
        cleanService,
        project_description.trim(),
        required_features ? required_features.trim() : null,
        budget ? budget.trim() : null,
        timeline ? timeline.trim() : null,
        reference_website ? reference_website.trim() : null,
        preferred_contact_method,
        req.ip || null,
      ]
    );

    return res.status(201).json({
      id: result.insertId,
      referenceCode: `ZYN-SRV-${result.insertId}`,
      message: 'Your service quote request has been saved securely in our database.',
    });
  } catch (err) {
    return next(err);
  }
};

exports.submitCourseEnquiry = async (req, res, next) => {
  try {
    if (req.body.website_hp) return res.status(200).json({ message: 'Received.' });

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg, errors: errors.array() });
    }

    const {
      full_name, email, whatsapp_number, city, qualification, interested_course,
      preferred_learning_mode, duration_preference, skill_level, message = '',
    } = req.body;

    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = whatsapp_number.trim();
    const digitsPhone = normalizePhone(cleanPhone);
    const cleanCourse = interested_course.trim();

    const [existing] = await pool.execute(
      `SELECT id FROM course_enquiries
       WHERE interested_course = ?
         AND (
           LOWER(email) = ?
           OR REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(whatsapp_number, ' ', ''), '-', ''), '+', ''), '(', ''), ')', '') = ?
         )
         AND created_at >= DATE_SUB(NOW(), INTERVAL 10 MINUTE)
       LIMIT 1`,
      [cleanCourse, cleanEmail, digitsPhone]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        duplicate: true,
        existingId: existing[0].id,
        error: `We have already received your course enquiry for "${cleanCourse}" (Ref #ZYN-CRS-${existing[0].id}). Our training coordinator will reach out shortly.`,
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO course_enquiries
       (full_name, email, whatsapp_number, city, qualification, interested_course, preferred_learning_mode, duration_preference, skill_level, message, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        full_name.trim(),
        cleanEmail,
        cleanPhone,
        city.trim(),
        qualification.trim(),
        cleanCourse,
        preferred_learning_mode,
        duration_preference.trim(),
        skill_level,
        message ? message.trim() : null,
        req.ip || null,
      ]
    );

    return res.status(201).json({
      id: result.insertId,
      referenceCode: `ZYN-CRS-${result.insertId}`,
      message: 'Your course enquiry has been saved securely in our database.',
    });
  } catch (err) {
    return next(err);
  }
};

exports.listServiceEnquiries = async (req, res, next) => {
  try {
    const { search = '', status = '', from = '', to = '' } = req.query;
    const conditions = [];
    const params = [];
    if (search.trim()) {
      conditions.push('(full_name LIKE ? OR whatsapp_number LIKE ? OR email LIKE ? OR company_name LIKE ? OR service_required LIKE ?)');
      const like = `%${search.trim()}%`;
      params.push(like, like, like, like, like);
    }
    if (status && ALLOWED_STATUSES.includes(status)) { conditions.push('status = ?'); params.push(status); }
    if (from) { conditions.push('DATE(created_at) >= ?'); params.push(from); }
    if (to) { conditions.push('DATE(created_at) <= ?'); params.push(to); }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const [rows] = await pool.execute(`SELECT * FROM service_enquiries ${where} ORDER BY created_at DESC`, params);
    res.json(rows);
  } catch (err) { next(err); }
};

exports.listCourseEnquiries = async (req, res, next) => {
  try {
    const { search = '', status = '', from = '', to = '' } = req.query;
    const conditions = [];
    const params = [];
    if (search.trim()) {
      conditions.push('(full_name LIKE ? OR whatsapp_number LIKE ? OR email LIKE ? OR city LIKE ? OR interested_course LIKE ?)');
      const like = `%${search.trim()}%`;
      params.push(like, like, like, like, like);
    }
    if (status && ALLOWED_STATUSES.includes(status)) { conditions.push('status = ?'); params.push(status); }
    if (from) { conditions.push('DATE(created_at) >= ?'); params.push(from); }
    if (to) { conditions.push('DATE(created_at) <= ?'); params.push(to); }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const [rows] = await pool.execute(`SELECT * FROM course_enquiries ${where} ORDER BY created_at DESC`, params);
    res.json(rows);
  } catch (err) { next(err); }
};

exports.updateServiceStatus = async (req, res, next) => {
  try {
    const { status, admin_notes } = req.body;
    if (!ALLOWED_STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status value.' });
    await pool.execute('UPDATE service_enquiries SET status = ?, admin_notes = COALESCE(?, admin_notes) WHERE id = ?', [status, admin_notes ?? null, req.params.id]);
    res.json({ message: 'Service enquiry status updated.' });
  } catch (err) { next(err); }
};

exports.updateCourseStatus = async (req, res, next) => {
  try {
    const { status, admin_notes } = req.body;
    if (!ALLOWED_STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status value.' });
    await pool.execute('UPDATE course_enquiries SET status = ?, admin_notes = COALESCE(?, admin_notes) WHERE id = ?', [status, admin_notes ?? null, req.params.id]);
    res.json({ message: 'Course enquiry status updated.' });
  } catch (err) { next(err); }
};

exports.exportServiceCsv = async (_req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM service_enquiries ORDER BY created_at DESC');
    const csv = toCsv([
      { key: 'id', label: 'ID' }, { key: 'full_name', label: 'Full Name' },
      { key: 'company_name', label: 'Company Name' }, { key: 'email', label: 'Email' },
      { key: 'whatsapp_number', label: 'WhatsApp Number' }, { key: 'service_required', label: 'Service Required' },
      { key: 'project_description', label: 'Project Description' }, { key: 'required_features', label: 'Required Features' },
      { key: 'budget', label: 'Budget' }, { key: 'timeline', label: 'Timeline' },
      { key: 'reference_website', label: 'Reference Website' }, { key: 'preferred_contact_method', label: 'Preferred Contact' },
      { key: 'status', label: 'Status' }, { key: 'created_at', label: 'Submitted At' },
    ], rows);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="zynovate-service-enquiries.csv"');
    res.send(csv);
  } catch (err) { next(err); }
};

exports.exportCourseCsv = async (_req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM course_enquiries ORDER BY created_at DESC');
    const csv = toCsv([
      { key: 'id', label: 'ID' }, { key: 'full_name', label: 'Full Name' },
      { key: 'email', label: 'Email' }, { key: 'whatsapp_number', label: 'WhatsApp Number' },
      { key: 'city', label: 'City' }, { key: 'qualification', label: 'Qualification' },
      { key: 'interested_course', label: 'Interested Course' }, { key: 'preferred_learning_mode', label: 'Learning Mode' },
      { key: 'duration_preference', label: 'Duration Preference' }, { key: 'skill_level', label: 'Skill Level' },
      { key: 'message', label: 'Message' }, { key: 'status', label: 'Status' },
      { key: 'created_at', label: 'Submitted At' },
    ], rows);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="zynovate-course-enquiries.csv"');
    res.send(csv);
  } catch (err) { next(err); }
};
