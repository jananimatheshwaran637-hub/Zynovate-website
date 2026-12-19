const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

// Compared against when the e-mail is unknown so response time does not reveal which accounts exist.
const DUMMY_HASH = bcrypt.hashSync('zynovate-timing-equaliser', 12);

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const [rows] = await pool.execute('SELECT * FROM admin_users WHERE email = ? LIMIT 1', [email.trim().toLowerCase()]);
    const admin = rows[0];
    if (!admin) {
      await bcrypt.compare(password, DUMMY_HASH);
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const valid = await bcrypt.compare(password, admin.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    await pool.execute('UPDATE admin_users SET last_login_at = NOW() WHERE id = ?', [admin.id]);

    const token = jwt.sign(
      { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
      process.env.JWT_SECRET,
      { algorithm: 'HS256', expiresIn: process.env.JWT_EXPIRES_IN || '12h' }
    );

    return res.json({
      token,
      admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    return next(err);
  }
};

exports.me = async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, name, email, role, last_login_at FROM admin_users WHERE id = ?',
      [req.admin.id]
    );
    if (!rows[0]) return res.status(404).json({ error: 'Admin user not found.' });
    return res.json({ admin: rows[0] });
  } catch (err) {
    return next(err);
  }
};

exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (
      typeof currentPassword !== 'string' || typeof newPassword !== 'string' ||
      !currentPassword || newPassword.length < 8 || newPassword.length > 72
    ) {
      return res.status(400).json({ error: 'New password must be between 8 and 72 characters.' });
    }

    const [rows] = await pool.execute('SELECT * FROM admin_users WHERE id = ?', [req.admin.id]);
    const admin = rows[0];
    const valid = await bcrypt.compare(currentPassword, admin.password_hash);
    if (!valid) return res.status(401).json({ error: 'Current password is incorrect.' });

    const newHash = await bcrypt.hash(newPassword, 12);
    await pool.execute('UPDATE admin_users SET password_hash = ? WHERE id = ?', [newHash, req.admin.id]);
    return res.json({ message: 'Password updated successfully.' });
  } catch (err) {
    return next(err);
  }
};
