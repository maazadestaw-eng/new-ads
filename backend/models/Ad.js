// models/Ad.js
const mongoose = require("mongoose");

const adSchema = new mongoose.Schema(
  {
   campaign: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Campaign",
    },

    title: String,

    type: String,

    cost: Number,

    status: {
      type: String,
      default: "Pending",
    },

    views: {
      type: Number,
      default: 0,
    },
 clicks: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);
module.exports = mongoose.model("Ad", adSchema);