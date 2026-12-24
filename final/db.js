const mongoose = require('mongoose');

module.exports = async function connect() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection failed. Check MONGO_URI in .env:', err.message);
    process.exit(1);
  }
};
