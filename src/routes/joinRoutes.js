const express = require('express');
const JoinEnquiry = require('../models/JoinEnquiry');
const { getDbStatus } = require('../config/db');
const { formRateLimiter, honeypotGuard } = require('../middleware/spamAndRateLimit');

const router = express.Router();

router.get('/', async (_req, res, next) => {
  try {
    if (getDbStatus() !== 'connected') {
      return res.status(503).json({
        success: false,
        message: 'Database connection is currently unavailable.',
      });
    }

    const items = await JoinEnquiry.find().sort({ createdAt: -1 }).limit(100).lean();
    return res.json({ success: true, items });
  } catch (error) {
    next(error);
  }
});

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

router.delete('/:id', async (req, res, next) => {
  try {
    if (getDbStatus() !== 'connected') {
      return res.status(503).json({
        success: false,
        message: 'Database connection is currently unavailable.',
      });
    }

    const deleted = await JoinEnquiry.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }
    return res.json({ success: true, message: 'Enquiry deleted.' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
