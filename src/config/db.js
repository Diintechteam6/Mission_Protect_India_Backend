const mongoose = require('mongoose');

let isConnected = false;

/**
 * Connect to MongoDB using Mongoose.
 * Logs clear status without crashing the API process if MongoDB is offline.
 */
async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mission_protect_india';

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log('MongoDB connected successfully');
  } catch (error) {
    isConnected = false;
    console.error('MongoDB connection failed:', error.message);
  }

  mongoose.connection.on('disconnected', () => {
    isConnected = false;
  });

  mongoose.connection.on('connected', () => {
    isConnected = true;
  });
}

function getDbStatus() {
  return mongoose.connection.readyState === 1 && isConnected ? 'connected' : 'disconnected';
}

module.exports = { connectDB, getDbStatus };
