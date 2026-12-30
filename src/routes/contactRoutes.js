const express = require('express');
const ContactMessage = require('../models/ContactMessage');
const { getDbStatus } = require('../config/db');
const { formRateLimiter, honeypotGuard } = require('../middleware/spamAndRateLimit');

const router = express.Router();

router.post('/', formRateLimiter, honeypotGuard, async (req, res, next) => {
  try {
    if (getDbStatus() !== 'connected') {
      return res.status(503).json({
        success: false,
        message: 'Database connection is currently unavailable. Please configure MONGO_URI and ensure MongoDB is running.',
      });
    }

    const { name, email, phone, subject, message } = req.body;

    const contactEntry = await ContactMessage.create({
      name,
      email,
      phone,
      subject,
      message,
    });

    return res.status(201).json({
      success: true,
      message: 'Your message has been received. Thank you for contacting Mission Protect India.',
      referenceId: contactEntry._id,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
