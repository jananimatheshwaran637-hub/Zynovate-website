/**
 * Upload middleware (Multer 2.x).
 *
 * Defence in depth for admin uploads:
 *  1. Allow-list of MIME types AND file extensions that must agree with each other.
 *  2. The stored file extension is derived from the validated MIME type, never from the
 *     client-supplied name, so `shell.php`/`x.html`/`x.js` can never be stored.
 *  3. Generated filenames: timestamp + random token + sanitised base name (no path separators,
 *     no dots other than the extension) so path traversal and overwrites are impossible.
 *  4. After Multer has written the file we verify its magic bytes (and scan SVG markup for
 *     scripts) because the client-declared Content-Type is not trustworthy.
 *  5. Per-type size caps (5 MB images, 100 MB videos) and field/part count limits.
 *  6. Rejected files are deleted from disk; files of requests that end with a 4xx are cleaned up.
 */
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const imageDir = path.join(__dirname, '../../uploads/images');
const videoDir = path.join(__dirname, '../../uploads/videos');
fs.mkdirSync(imageDir, { recursive: true });
fs.mkdirSync(videoDir, { recursive: true });

const MB = 1024 * 1024;
const IMAGE_MAX_BYTES = 5 * MB;
const VIDEO_MAX_BYTES = 100 * MB;

// mime -> allowed extensions (first one is the canonical extension used when storing)
const IMAGE_TYPES = {
  'image/png': ['.png'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/webp': ['.webp'],
  'image/svg+xml': ['.svg'],
};
const VIDEO_TYPES = {
  'video/mp4': ['.mp4', '.m4v'],
  'video/webm': ['.webm'],
  'video/quicktime': ['.mov'],
};

class UploadError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.name = 'UploadError';
    this.status = status;
    this.expose = true;
  }
}

const safeBaseName = (originalname) => {
  const base = path
    .basename(String(originalname || ''), path.extname(String(originalname || '')))
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 40);
  return base || 'file';
};

const makeFilename = (file, typeMap) => {
  const canonicalExt = (typeMap[file.mimetype] || ['.bin'])[0];
  return `${Date.now()}-${crypto.randomBytes(6).toString('hex')}-${safeBaseName(file.originalname)}${canonicalExt}`;
};

const extensionMatches = (file, typeMap) => {
  const allowed = typeMap[file.mimetype];
  if (!allowed) return false;
  return allowed.includes(path.extname(String(file.originalname || '')).toLowerCase());
};

const diskStorage = (resolveDir, resolveTypeMap) =>
  multer.diskStorage({
    destination: (_req, file, cb) => cb(null, resolveDir(file)),
    filename: (_req, file, cb) => cb(null, makeFilename(file, resolveTypeMap(file))),
  });

const IMAGE_MESSAGE = 'Only PNG, JPEG, WEBP, or SVG images (max 5 MB) are allowed.';
const VIDEO_MESSAGE = 'Only MP4, WebM, or MOV video files (max 100 MB) are allowed.';

const imageFilter = (message = IMAGE_MESSAGE) => (_req, file, cb) =>
  extensionMatches(file, IMAGE_TYPES) ? cb(null, true) : cb(new UploadError(message));
const videoFilter = (message = VIDEO_MESSAGE) => (_req, file, cb) =>
  extensionMatches(file, VIDEO_TYPES) ? cb(null, true) : cb(new UploadError(message));

const baseLimits = { fields: 40, fieldSize: 512 * 1024, parts: 50, headerPairs: 100 };

// ---------------------------------------------------------------- content verification

const hasPrefix = (buf, bytes, offset = 0) => bytes.every((b, i) => buf[offset + i] === b);
const ascii = (buf, start, end) => buf.toString('latin1', start, end);

const SVG_HEADER = /^(?:<\?xml[\s\S]*?\?>\s*)?(?:<!--[\s\S]*?-->\s*)*(?:<!DOCTYPE\s+svg[^>[]*>\s*)?<svg[\s>]/i;
const SVG_FORBIDDEN = [
  /<script/i,
  /<foreignObject/i,
  /<iframe/i,
  /<embed/i,
  /<object/i,
  /<!ENTITY/i,
  /\son[a-z]+\s*=/i,
  /javascript\s*:/i,
  /data\s*:\s*text\/html/i,
];

function verifyContent(file) {
  const fd = fs.openSync(file.path, 'r');
  let head;
  try {
    head = Buffer.alloc(32);
    const read = fs.readSync(fd, head, 0, 32, 0);
    head = head.subarray(0, read);
  } finally {
    fs.closeSync(fd);
  }
  if (head.length < 12) return false;

  switch (file.mimetype) {
    case 'image/png':
      return hasPrefix(head, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    case 'image/jpeg':
      return hasPrefix(head, [0xff, 0xd8, 0xff]);
    case 'image/webp':
      return ascii(head, 0, 4) === 'RIFF' && ascii(head, 8, 12) === 'WEBP';
    case 'video/webm':
      return hasPrefix(head, [0x1a, 0x45, 0xdf, 0xa3]);
    case 'video/mp4':
      return ascii(head, 4, 8) === 'ftyp';
    case 'video/quicktime':
      return ['ftyp', 'moov', 'mdat', 'wide', 'free', 'skip'].includes(ascii(head, 4, 8));
    case 'image/svg+xml': {
      // Size already capped at 5 MB, so reading the markup into memory is fine.
      const text = fs.readFileSync(file.path, 'utf8').replace(/^\uFEFF/, '').trimStart();
      if (!SVG_HEADER.test(text)) return false;
      return !SVG_FORBIDDEN.some((rx) => rx.test(text));
    }
    default:
      return false;
  }
}

const collectFiles = (req) => {
  const files = [];
  if (req.file) files.push(req.file);
  if (Array.isArray(req.files)) files.push(...req.files);
  else if (req.files && typeof req.files === 'object') {
    for (const list of Object.values(req.files)) files.push(...list);
  }
  return files;
};

const removeFiles = (files) => {
  for (const f of files) {
    if (f && f.path) fs.unlink(f.path, () => {});
  }
};

function verifyUploadedFiles(req, res, next) {
  const files = collectFiles(req);
  if (!files.length) return next();

  for (const file of files) {
    const isVideo = Boolean(VIDEO_TYPES[file.mimetype]);
    const maxBytes = isVideo ? VIDEO_MAX_BYTES : IMAGE_MAX_BYTES;
    let ok = file.size <= maxBytes;
    let message = isVideo ? VIDEO_MESSAGE : IMAGE_MESSAGE;
    if (!ok) {
      message = isVideo ? 'Video exceeds the 100 MB limit.' : 'Image exceeds the 5 MB limit.';
    } else {
      try {
        ok = verifyContent(file);
        if (!ok) message = `The uploaded file content does not match its declared type. ${message}`;
      } catch {
        ok = false;
      }
    }
    if (!ok) {
      removeFiles(files);
      return next(new UploadError(message));
    }
  }

  // If the controller rejects the request (4xx), do not leave orphaned files behind.
  res.once('finish', () => {
    if (res.statusCode >= 400 && res.statusCode < 500) removeFiles(files);
  });
  return next();
}

/** Wrap a Multer instance so `.single()` / `.fields()` also run content verification. */
const withVerification = (instance) => ({
  single: (name) => [instance.single(name), verifyUploadedFiles],
  fields: (defs) => [instance.fields(defs), verifyUploadedFiles],
});

// ---------------------------------------------------------------- upload instances

const imageUpload = withVerification(
  multer({
    storage: diskStorage(() => imageDir, () => IMAGE_TYPES),
    limits: { ...baseLimits, fileSize: IMAGE_MAX_BYTES, files: 1 },
    fileFilter: imageFilter(),
  })
);

const videoUpload = withVerification(
  multer({
    storage: diskStorage(() => videoDir, () => VIDEO_TYPES),
    limits: { ...baseLimits, fileSize: VIDEO_MAX_BYTES, files: 1 },
    fileFilter: videoFilter(),
  })
);

const promoMediaUpload = withVerification(
  multer({
    storage: diskStorage(
      (file) => (file.fieldname === 'video' ? videoDir : imageDir),
      (file) => (file.fieldname === 'video' ? VIDEO_TYPES : IMAGE_TYPES)
    ),
    limits: { ...baseLimits, fileSize: VIDEO_MAX_BYTES, files: 2 },
    fileFilter: (req, file, cb) => {
      if (file.fieldname === 'video') return videoFilter()(req, file, cb);
      if (file.fieldname === 'thumbnail') {
        return imageFilter('Thumbnail must be a PNG, JPEG, WEBP, or SVG image (max 5 MB).')(req, file, cb);
      }
      return cb(new UploadError('Unexpected upload field.'));
    },
  })
);

module.exports = {
  imageUpload,
  videoUpload,
  promoMediaUpload,
  UploadError,
  // exported for tests
  _internal: { makeFilename, safeBaseName, extensionMatches, verifyContent, IMAGE_TYPES, VIDEO_TYPES },
};
