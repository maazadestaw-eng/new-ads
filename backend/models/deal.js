const mongoose = require("mongoose");

const dealSchema = new mongoose.Schema({
  campaign: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Campaign",
  },

  advertiser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  adminNote: String,

  discount: Number,

  status: {
    type: String,
    enum: ["active", "pending", "rejected"],
    default: "active",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Deal", dealSchema);