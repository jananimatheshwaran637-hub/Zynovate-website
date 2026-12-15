const { pool } = require('../config/db');

const slugify = (text) =>
  String(text).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const safeParse = (v, fb = []) => {
  if (Array.isArray(v)) return v;
  try { return JSON.parse(v); } catch { return fb; }
};

exports.list = async (_req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM courses ORDER BY display_order ASC, id DESC');
    res.json(rows.map((c) => ({
      ...c,
      syllabus: safeParse(c.syllabus_json, []),
      outcomes: safeParse(c.outcomes_json, []),
    })));
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { title, category, icon_key, short_description, duration, fees, level, syllabus, outcomes, is_active = 1, display_order = 0 } = req.body;
    if (!title || !short_description || !duration) {
      return res.status(400).json({ error: 'Title, description, and duration are required.' });
    }
    const slug = `${slugify(title)}-${Date.now().toString().slice(-4)}`;
    const iconUrl = req.file ? `/uploads/images/${req.file.filename}` : null;
    const syllabusArr = typeof syllabus === 'string' ? JSON.parse(syllabus) : (syllabus || []);
    const outcomesArr = typeof outcomes === 'string' ? JSON.parse(outcomes) : (outcomes || []);

    const [result] = await pool.execute(
      `INSERT INTO courses (title, slug, category, icon_key, icon_url, short_description, duration, fees, level, syllabus_json, outcomes_json, is_active, display_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, slug, category || 'General', icon_key || 'code', iconUrl, short_description, duration, fees || 'Contact for Fees', level || 'Beginner to Advanced', JSON.stringify(syllabusArr), JSON.stringify(outcomesArr), Number(is_active), Number(display_order)]
    );
    res.status(201).json({ id: result.insertId, message: 'Course created successfully.' });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, category, icon_key, short_description, duration, fees, level, syllabus, outcomes, is_active, display_order } = req.body;
    const [existing] = await pool.execute('SELECT * FROM courses WHERE id = ?', [id]);
    if (!existing[0]) return res.status(404).json({ error: 'Course not found.' });

    const iconUrl = req.file ? `/uploads/images/${req.file.filename}` : existing[0].icon_url;
    const syllabusJson = syllabus !== undefined
      ? JSON.stringify(typeof syllabus === 'string' ? JSON.parse(syllabus) : syllabus)
      : JSON.stringify(safeParse(existing[0].syllabus_json));
    const outcomesJson = outcomes !== undefined
      ? JSON.stringify(typeof outcomes === 'string' ? JSON.parse(outcomes) : outcomes)
      : JSON.stringify(safeParse(existing[0].outcomes_json));

    await pool.execute(
      `UPDATE courses SET title=?, category=?, icon_key=?, icon_url=?, short_description=?, duration=?, fees=?, level=?, syllabus_json=?, outcomes_json=?, is_active=?, display_order=?
       WHERE id=?`,
      [
        title ?? existing[0].title,
        category ?? existing[0].category,
        icon_key ?? existing[0].icon_key,
        iconUrl,
        short_description ?? existing[0].short_description,
        duration ?? existing[0].duration,
        fees ?? existing[0].fees,
        level ?? existing[0].level,
        syllabusJson,
        outcomesJson,
        is_active !== undefined ? Number(is_active) : existing[0].is_active,
        display_order !== undefined ? Number(display_order) : existing[0].display_order,
        id,
      ]
    );
    res.json({ message: 'Course updated successfully.' });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await pool.execute('DELETE FROM courses WHERE id = ?', [req.params.id]);
    res.json({ message: 'Course deleted successfully.' });
  } catch (err) { next(err); }
};
