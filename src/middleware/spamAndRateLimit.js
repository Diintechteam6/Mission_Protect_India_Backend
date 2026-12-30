const { rateLimit } = require('express-rate-limit');

const formRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many submissions from this IP. Please try again after 15 minutes.',
  },
});

/**
 * Reject automated bots that fill the hidden honeypot field.
 */
function honeypotGuard(req, res, next) {
  if (req.body && typeof req.body.website === 'string' && req.body.website.trim().length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Submission rejected by spam protection.',
    });
  }
  next();
}

module.exports = { formRateLimiter, honeypotGuard };
