const { pool } = require('../config/db');

exports.getAll = async (_req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM website_settings ORDER BY category, setting_key');
    const map = {};
    for (const r of rows) map[r.setting_key] = r.setting_value;
    res.json({ settings: map, rows });
  } catch (err) { next(err); }
};

exports.bulkUpdate = async (req, res, next) => {
  try {
    const updates = req.body.settings || req.body;
    if (!updates || typeof updates !== 'object') {
      return res.status(400).json({ error: 'Invalid settings payload.' });
    }
    const entries = Object.entries(updates);
    if (entries.some(([key]) => !/^[A-Za-z0-9_.-]{1,120}$/.test(key))) {
      return res.status(400).json({ error: 'Invalid setting key.' });
    }
    for (const [key, value] of entries) {
      await pool.execute(
        `INSERT INTO website_settings (setting_key, setting_value)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [key, String(value ?? '')]
      );
    }
    res.json({ message: 'Website settings saved and published.' });
  } catch (err) { next(err); }
};

exports.uploadTrainingVideo = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Video file is required.' });
    const filePath = `/uploads/videos/${req.file.filename}`;
    await pool.execute(
      `INSERT INTO media_assets (asset_key, file_name, file_path, mime_type, file_size_bytes, media_type, uploaded_by)
       VALUES ('training_video', ?, ?, ?, ?, 'video', ?)`,
      [req.file.originalname, filePath, req.file.mimetype, req.file.size, req.admin.id]
    );
    await pool.execute(
      `INSERT INTO website_settings (setting_key, setting_value, category)
       VALUES ('training_video_url', ?, 'media')
       ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
      [filePath]
    );
    res.json({ url: filePath, message: 'Training video updated successfully.' });
  } catch (err) { next(err); }
};

exports.uploadImageAsset = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Image file is required.' });
    const filePath = `/uploads/images/${req.file.filename}`;
    const assetKey = req.body.asset_key || 'general_image';
    await pool.execute(
      `INSERT INTO media_assets (asset_key, file_name, file_path, mime_type, file_size_bytes, media_type, uploaded_by)
       VALUES (?, ?, ?, ?, ?, 'image', ?)`,
      [assetKey, req.file.originalname, filePath, req.file.mimetype, req.file.size, req.admin.id]
    );
    if (req.body.setting_key) {
      await pool.execute(
        `INSERT INTO website_settings (setting_key, setting_value, category)
         VALUES (?, ?, 'media')
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [req.body.setting_key, filePath]
      );
    }
    res.json({ url: filePath, message: 'Image uploaded successfully.' });
  } catch (err) { next(err); }
};
