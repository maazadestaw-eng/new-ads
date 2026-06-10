const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ['admin', 'advertiser', 'user'],
    default: 'user'
  }
}, { timestamps: true });

// ✅ FIX HERE
module.exports = mongoose.models.User || mongoose.model('User', userSchema);