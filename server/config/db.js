const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    console.error('Database features will be unavailable until you fix the connection.');
    console.error('Check server/.env MONGO_URI and your MongoDB Atlas Network Access IP whitelist.');
    // Rethrow the error so the caller can decide how to handle startup failure.
    throw error;
  }
};

module.exports = connectDB;