const { pool } = require('../config/db');

const safeParse = (v, fb = []) => {
  if (Array.isArray(v)) return v;
  try { return JSON.parse(v); } catch { return fb; }
};

exports.list = async (_req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM projects ORDER BY is_highlighted DESC, display_order ASC, id DESC');
    res.json(rows.map((p) => ({ ...p, technologies: safeParse(p.technologies_json, []) })));
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { title, description, technologies, category, live_demo_url, project_value_inr = 0, status = 'Completed', is_highlighted = 0, display_order = 0 } = req.body;
    if (!title || !description || !category) {
      return res.status(400).json({ error: 'Title, description, and category are required.' });
    }
    const imageUrl = req.file ? `/uploads/images/${req.file.filename}` : null;
    const techArr = typeof technologies === 'string' ? JSON.parse(technologies) : (technologies || []);

    const [result] = await pool.execute(
      `INSERT INTO projects (title, description, image_url, technologies_json, category, live_demo_url, project_value_inr, status, is_highlighted, display_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, description, imageUrl, JSON.stringify(techArr), category, live_demo_url || null, Number(project_value_inr), status, Number(is_highlighted), Number(display_order)]
    );
    res.status(201).json({ id: result.insertId, message: 'Project added successfully.' });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.execute('SELECT * FROM projects WHERE id = ?', [id]);
    if (!existing[0]) return res.status(404).json({ error: 'Project not found.' });

    const { title, description, technologies, category, live_demo_url, project_value_inr, status, is_highlighted, display_order } = req.body;
    const imageUrl = req.file ? `/uploads/images/${req.file.filename}` : existing[0].image_url;
    const techJson = technologies !== undefined
      ? JSON.stringify(typeof technologies === 'string' ? JSON.parse(technologies) : technologies)
      : JSON.stringify(safeParse(existing[0].technologies_json));

    await pool.execute(
      `UPDATE projects SET title=?, description=?, image_url=?, technologies_json=?, category=?, live_demo_url=?, project_value_inr=?, status=?, is_highlighted=?, display_order=?
       WHERE id=?`,
      [
        title ?? existing[0].title,
        description ?? existing[0].description,
        imageUrl,
        techJson,
        category ?? existing[0].category,
        live_demo_url !== undefined ? live_demo_url : existing[0].live_demo_url,
        project_value_inr !== undefined ? Number(project_value_inr) : existing[0].project_value_inr,
        status ?? existing[0].status,
        is_highlighted !== undefined ? Number(is_highlighted) : existing[0].is_highlighted,
        display_order !== undefined ? Number(display_order) : existing[0].display_order,
        id,
      ]
    );
    res.json({ message: 'Project updated successfully.' });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await pool.execute('DELETE FROM projects WHERE id = ?', [req.params.id]);
    res.json({ message: 'Project deleted successfully.' });
  } catch (err) { next(err); }
};
