const { pool } = require('../config/db');

exports.list = async (_req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM achievements ORDER BY display_order ASC, id ASC');
    res.json(rows);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { metric_key, label, numeric_value, prefix = '', suffix = '', description = '', icon_key = 'award', is_primary = 0, display_order = 10 } = req.body;
    if (!label || numeric_value === undefined) {
      return res.status(400).json({ error: 'Label and numeric value are required.' });
    }
    const key = metric_key || `custom_${Date.now()}`;
    const [result] = await pool.execute(
      `INSERT INTO achievements (metric_key, label, numeric_value, prefix, suffix, description, icon_key, is_primary, display_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [key, label, Number(numeric_value), prefix, suffix, description, icon_key, Number(is_primary), Number(display_order)]
    );
    res.status(201).json({ id: result.insertId, message: 'Achievement added successfully.' });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.execute('SELECT * FROM achievements WHERE id = ?', [id]);
    if (!existing[0]) return res.status(404).json({ error: 'Achievement not found.' });

    const { label, numeric_value, prefix, suffix, description, icon_key, is_primary, display_order } = req.body;
    await pool.execute(
      `UPDATE achievements SET label=?, numeric_value=?, prefix=?, suffix=?, description=?, icon_key=?, is_primary=?, display_order=?
       WHERE id=?`,
      [
        label ?? existing[0].label,
        numeric_value !== undefined ? Number(numeric_value) : existing[0].numeric_value,
        prefix !== undefined ? prefix : existing[0].prefix,
        suffix !== undefined ? suffix : existing[0].suffix,
        description !== undefined ? description : existing[0].description,
        icon_key ?? existing[0].icon_key,
        is_primary !== undefined ? Number(is_primary) : existing[0].is_primary,
        display_order !== undefined ? Number(display_order) : existing[0].display_order,
        id,
      ]
    );
    res.json({ message: 'Achievement updated successfully.' });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await pool.execute('DELETE FROM achievements WHERE id = ?', [req.params.id]);
    res.json({ message: 'Achievement removed.' });
  } catch (err) { next(err); }
};
