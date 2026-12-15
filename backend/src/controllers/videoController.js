const { pool } = require('../config/db');

const isValidYouTubeUrl = (url) => {
  if (!url) return false;
  return /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/|shorts\/)|youtu\.be\/)[A-Za-z0-9_-]{11}/.test(url.trim());
};

const toBool = (val, fallback = false) => {
  if (val === undefined || val === null || val === '') return fallback;
  if (typeof val === 'boolean') return val;
  return val === 'true' || val === '1' || val === 1;
};

exports.listPublic = async (_req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM promotional_videos WHERE is_active = 1 ORDER BY is_featured DESC, display_order ASC, id DESC'
    );
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
};

exports.listAdmin = async (_req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM promotional_videos ORDER BY is_featured DESC, display_order ASC, id DESC'
    );
    return res.json(rows);
  } catch (err) {
    return next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const {
      title = '',
      description = '',
      category = 'AI Promo',
      video_type = 'youtube',
      video_url = '',
      thumbnail_url = '',
      duration_label = '',
      is_featured = false,
      is_active = true,
      display_order = 0,
    } = req.body;

    if (!title.trim()) {
      return res.status(400).json({ error: 'Video title is required.' });
    }

    const uploadedVideo = req.files?.video?.[0];
    const uploadedThumb = req.files?.thumbnail?.[0];

    const finalType = video_type === 'upload' || uploadedVideo ? 'upload' : 'youtube';
    const finalVideoUrl = uploadedVideo ? `/uploads/videos/${uploadedVideo.filename}` : video_url.trim();
    const finalThumbUrl = uploadedThumb
      ? `/uploads/images/${uploadedThumb.filename}`
      : (thumbnail_url.trim() || null);

    if (!finalVideoUrl) {
      return res.status(400).json({ error: 'Please provide a YouTube video URL or upload a video file.' });
    }

    if (finalType === 'youtube' && !isValidYouTubeUrl(finalVideoUrl)) {
      return res.status(400).json({
        error: 'Please enter a valid YouTube URL (youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/..., or youtube.com/embed/...).',
      });
    }

    const featuredFlag = toBool(is_featured, false);
    const activeFlag = toBool(is_active, true);

    if (featuredFlag) {
      await pool.execute('UPDATE promotional_videos SET is_featured = 0');
    }

    const [result] = await pool.execute(
      `INSERT INTO promotional_videos
       (title, description, category, video_type, video_url, thumbnail_url, duration_label, is_featured, is_active, display_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title.trim(),
        description.trim() || null,
        category.trim() || 'AI Promo',
        finalType,
        finalVideoUrl,
        finalThumbUrl,
        duration_label.trim() || null,
        featuredFlag ? 1 : 0,
        activeFlag ? 1 : 0,
        Number(display_order || 0),
      ]
    );

    if (uploadedVideo) {
      await pool.execute(
        `INSERT INTO media_assets (asset_key, file_name, file_path, mime_type, file_size_bytes, media_type, uploaded_by)
         VALUES ('promo_video', ?, ?, ?, ?, 'video', ?)`,
        [uploadedVideo.originalname, finalVideoUrl, uploadedVideo.mimetype, uploadedVideo.size, req.admin.id]
      );
    }

    const [created] = await pool.execute('SELECT * FROM promotional_videos WHERE id = ?', [result.insertId]);
    return res.status(201).json({ video: created[0], message: 'Promotional video added successfully.' });
  } catch (err) {
    return next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [existingRows] = await pool.execute('SELECT * FROM promotional_videos WHERE id = ?', [id]);
    if (!existingRows.length) {
      return res.status(404).json({ error: 'Promotional video not found.' });
    }
    const current = existingRows[0];

    const {
      title = current.title,
      description = current.description || '',
      category = current.category || 'AI Promo',
      video_type = current.video_type,
      video_url = current.video_url,
      thumbnail_url = current.thumbnail_url || '',
      duration_label = current.duration_label || '',
      is_featured = current.is_featured,
      is_active = current.is_active,
      display_order = current.display_order,
    } = req.body;

    if (!String(title).trim()) {
      return res.status(400).json({ error: 'Video title is required.' });
    }

    const uploadedVideo = req.files?.video?.[0];
    const uploadedThumb = req.files?.thumbnail?.[0];

    const finalType = uploadedVideo ? 'upload' : (video_type === 'upload' ? 'upload' : 'youtube');
    const finalVideoUrl = uploadedVideo ? `/uploads/videos/${uploadedVideo.filename}` : String(video_url).trim();
    const finalThumbUrl = uploadedThumb
      ? `/uploads/images/${uploadedThumb.filename}`
      : (String(thumbnail_url).trim() || null);

    if (finalType === 'youtube' && !isValidYouTubeUrl(finalVideoUrl)) {
      return res.status(400).json({ error: 'Please enter a valid YouTube URL.' });
    }

    const featuredFlag = toBool(is_featured, Boolean(current.is_featured));
    const activeFlag = toBool(is_active, Boolean(current.is_active));

    if (featuredFlag) {
      await pool.execute('UPDATE promotional_videos SET is_featured = 0 WHERE id != ?', [id]);
    }

    await pool.execute(
      `UPDATE promotional_videos
       SET title = ?, description = ?, category = ?, video_type = ?, video_url = ?, thumbnail_url = ?,
           duration_label = ?, is_featured = ?, is_active = ?, display_order = ?
       WHERE id = ?`,
      [
        String(title).trim(),
        String(description).trim() || null,
        String(category).trim() || 'AI Promo',
        finalType,
        finalVideoUrl,
        finalThumbUrl,
        String(duration_label).trim() || null,
        featuredFlag ? 1 : 0,
        activeFlag ? 1 : 0,
        Number(display_order || 0),
        id,
      ]
    );

    const [updated] = await pool.execute('SELECT * FROM promotional_videos WHERE id = ?', [id]);
    return res.json({ video: updated[0], message: 'Promotional video updated successfully.' });
  } catch (err) {
    return next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    await pool.execute('DELETE FROM promotional_videos WHERE id = ?', [req.params.id]);
    return res.json({ message: 'Promotional video deleted.' });
  } catch (err) {
    return next(err);
  }
};
