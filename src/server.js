require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { connectDB } = require('./config/db');
const joinRoutes = require('./routes/joinRoutes');
const contactRoutes = require('./routes/contactRoutes');
const healthRoutes = require('./routes/healthRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://localhost:5174')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'DELETE'],
  })
);
app.use(express.json({ limit: '16kb' }));

app.use('/api/health', healthRoutes);
app.use('/api/join', joinRoutes);
app.use('/api/contact', contactRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
  });
});

app.use((err, req, res, _next) => {
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: errors[0] || 'Validation failed',
      errors,
    });
  }

  console.error('Server error:', err.message);
  return res.status(500).json({
    success: false,
    message: 'An unexpected server error occurred. Please try again later.',
  });
});

connectDB();

app.listen(PORT, () => {
  console.log(`Mission Protect India backend listening on port ${PORT}`);
});
