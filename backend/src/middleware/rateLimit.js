const rateLimit = require('express-rate-limit');

// All limiters key on req.ip, which is the real client address because server.js trusts only
// the loopback Nginx hop (`trust proxy`). Counters are in memory: correct for the single PM2
// fork-mode instance this app runs as.

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Please try again in 15 minutes.' },
});

const enquiryLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many submissions detected. Please wait a few minutes before retrying.' },
});

// Broad safety net for every other /api route (public bootstrap, admin panel, ...).
// Generous enough for normal browsing; /api/health is registered before it and is exempt.
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please slow down and try again shortly.' },
});

module.exports = { loginLimiter, enquiryLimiter, apiLimiter };
