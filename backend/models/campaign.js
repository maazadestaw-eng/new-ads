const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    budget: {
      type: Number,
      required: true,
    },

    advertiser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    description: String,

    platform: String,

    adContent: String,

    paymentMethod: String,

    paymentStatus: String,

    days: Number,

    totalCost: Number,

    startDate: String,

    endDate: String,

    status: {
      type: String,
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.models.Campaign || mongoose.model(
  "Campaign",
  campaignSchema
);
