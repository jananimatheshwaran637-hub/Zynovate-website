const { pool } = require('../config/db');

const safeParse = (val, fallback = []) => {
  if (Array.isArray(val) || (val && typeof val === 'object')) return val;
  if (!val) return fallback;
  try { return JSON.parse(val); } catch { return fallback; }
};

exports.getSiteBootstrap = async (_req, res, next) => {
  try {
    const [[courses], [services], [projects], [achievements], [settingsRows]] = await Promise.all([
      pool.execute('SELECT * FROM courses WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
      pool.execute('SELECT * FROM services WHERE is_active = 1 ORDER BY display_order ASC, id ASC'),
      pool.execute('SELECT * FROM projects ORDER BY is_highlighted DESC, display_order ASC, id DESC'),
      pool.execute('SELECT * FROM achievements ORDER BY display_order ASC, id ASC'),
      pool.execute('SELECT setting_key, setting_value FROM website_settings'),
    ]);

    let promotionalVideos = [];
    try {
      const [videoRows] = await pool.execute(
        'SELECT * FROM promotional_videos WHERE is_active = 1 ORDER BY is_featured DESC, display_order ASC, id DESC'
      );
      promotionalVideos = videoRows;
    } catch {
      promotionalVideos = [];
    }

    const settings = {};
    for (const row of settingsRows) settings[row.setting_key] = row.setting_value;

    return res.json({
      settings,
      achievements,
      promotionalVideos,
      courses: courses.map((c) => ({
        ...c,
        syllabus: safeParse(c.syllabus_json, []),
        technologies: safeParse(c.technologies_json, []),
        projects: safeParse(c.projects_json, []),
        skills: safeParse(c.skills_json, []),
        career_opportunities: safeParse(c.career_opportunities_json, []),
        outcomes: safeParse(c.outcomes_json, []),
      })),
      services: services.map((s) => ({
        ...s,
        features: safeParse(s.features_json, []),
        benefits: safeParse(s.benefits_json, []),
        technologies: safeParse(s.technologies_json, []),
        process: safeParse(s.process_json, []),
        deliverables: safeParse(s.deliverables_json, []),
      })),
      projects: projects.map((p) => ({
        ...p,
        technologies: safeParse(p.technologies_json, []),
      })),
    });
  } catch (err) {
    return next(err);
  }
};
