const multer = require('multer');
const path = require('path');
const fs = require('fs');

const imageDir = path.join(__dirname, '../../uploads/images');
const videoDir = path.join(__dirname, '../../uploads/videos');
fs.mkdirSync(imageDir, { recursive: true });
fs.mkdirSync(videoDir, { recursive: true });

const makeSafeName = (originalname) => {
  const ext = path.extname(originalname).toLowerCase();
  const safeName = path
    .basename(originalname, ext)
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 40);
  return `${Date.now()}-${safeName}${ext}`;
};

const makeStorage = (destDir) =>
  multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, destDir),
    filename: (_req, file, cb) => cb(null, makeSafeName(file.originalname)),
  });

const ALLOWED_IMAGE_MIME = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
const ALLOWED_VIDEO_MIME = ['video/mp4', 'video/webm', 'video/quicktime'];

const imageUpload = multer({
  storage: makeStorage(imageDir),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_IMAGE_MIME.includes(file.mimetype)) return cb(null, true);
    return cb(new Error('Only PNG, JPEG, WEBP, or SVG images are allowed.'));
  },
});

const videoUpload = multer({
  storage: makeStorage(videoDir),
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_VIDEO_MIME.includes(file.mimetype)) return cb(null, true);
    return cb(new Error('Only MP4, WebM, or MOV video files are allowed.'));
  },
});

const promoMediaUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, file, cb) => {
      if (file.fieldname === 'video') return cb(null, videoDir);
      return cb(null, imageDir);
    },
    filename: (_req, file, cb) => cb(null, makeSafeName(file.originalname)),
  }),
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.fieldname === 'video') {
      if (ALLOWED_VIDEO_MIME.includes(file.mimetype)) return cb(null, true);
      return cb(new Error('Only MP4, WebM, or MOV video files are allowed.'));
    }
    if (file.fieldname === 'thumbnail') {
      if (ALLOWED_IMAGE_MIME.includes(file.mimetype)) return cb(null, true);
      return cb(new Error('Thumbnail must be a PNG, JPEG, WEBP, or SVG image.'));
    }
    return cb(new Error('Unexpected upload field.'));
  },
});

module.exports = { imageUpload, videoUpload, promoMediaUpload };
