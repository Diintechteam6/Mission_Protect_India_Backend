const express = require('express');
const JoinEnquiry = require('../models/JoinEnquiry');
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

    const {
      fullName,
      city,
      state,
      mobile,
      email,
      profession,
      interestType,
      message,
      consentGiven,
    } = req.body;

    const enquiry = await JoinEnquiry.create({
      fullName,
      city,
      state,
      mobile,
      email,
      profession,
      interestType,
      message,
      consentGiven: Boolean(consentGiven),
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you for your interest in Mission Protect India. Your enquiry has been recorded.',
      referenceId: enquiry._id,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
