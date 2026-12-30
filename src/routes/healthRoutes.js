const express = require('express');
const { getDbStatus } = require('../config/db');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Mission Protect India API',
    database: getDbStatus(),
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
