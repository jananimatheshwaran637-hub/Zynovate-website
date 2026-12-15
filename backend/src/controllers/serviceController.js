const { pool } = require('../config/db');

const slugify = (text) =>
  String(text).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const safeParse = (v, fb = []) => {
  if (Array.isArray(v)) return v;
  try { return JSON.parse(v); } catch { return fb; }
};

exports.list = async (_req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM services ORDER BY display_order ASC, id DESC');
    res.json(rows.map((s) => ({
      ...s,
      features: safeParse(s.features_json, []),
      technologies: safeParse(s.technologies_json, []),
    })));
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { title, icon_key, description, features, technologies, starting_price, is_active = 1, display_order = 0 } = req.body;
    if (!title || !description) return res.status(400).json({ error: 'Title and description are required.' });

    const slug = `${slugify(title)}-${Date.now().toString().slice(-4)}`;
    const iconUrl = req.file ? `/uploads/images/${req.file.filename}` : null;
    const featuresArr = typeof features === 'string' ? JSON.parse(features) : (features || []);
    const techArr = typeof technologies === 'string' ? JSON.parse(technologies) : (technologies || []);

    const [result] = await pool.execute(
      `INSERT INTO services (title, slug, icon_key, icon_url, description, features_json, technologies_json, starting_price, is_active, display_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, slug, icon_key || 'globe', iconUrl, description, JSON.stringify(featuresArr), JSON.stringify(techArr), starting_price || null, Number(is_active), Number(display_order)]
    );
    res.status(201).json({ id: result.insertId, message: 'Service created successfully.' });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.execute('SELECT * FROM services WHERE id = ?', [id]);
    if (!existing[0]) return res.status(404).json({ error: 'Service not found.' });

    const { title, icon_key, description, features, technologies, starting_price, is_active, display_order } = req.body;
    const iconUrl = req.file ? `/uploads/images/${req.file.filename}` : existing[0].icon_url;

    const featuresJson = features !== undefined
      ? JSON.stringify(typeof features === 'string' ? JSON.parse(features) : features)
      : JSON.stringify(safeParse(existing[0].features_json));
    const techJson = technologies !== undefined
      ? JSON.stringify(typeof technologies === 'string' ? JSON.parse(technologies) : technologies)
      : JSON.stringify(safeParse(existing[0].technologies_json));

    await pool.execute(
      `UPDATE services SET title=?, icon_key=?, icon_url=?, description=?, features_json=?, technologies_json=?, starting_price=?, is_active=?, display_order=?
       WHERE id=?`,
      [
        title ?? existing[0].title,
        icon_key ?? existing[0].icon_key,
        iconUrl,
        description ?? existing[0].description,
        featuresJson,
        techJson,
        starting_price !== undefined ? starting_price : existing[0].starting_price,
        is_active !== undefined ? Number(is_active) : existing[0].is_active,
        display_order !== undefined ? Number(display_order) : existing[0].display_order,
        id,
      ]
    );
    res.json({ message: 'Service updated successfully.' });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await pool.execute('DELETE FROM services WHERE id = ?', [req.params.id]);
    res.json({ message: 'Service deleted successfully.' });
  } catch (err) { next(err); }
};
