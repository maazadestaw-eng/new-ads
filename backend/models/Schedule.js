const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema({
  adName: String,
  location: String,
  startTime: Date,
  endTime: Date,
  status: {
    type: String,
    default: "Scheduled",
  },
}, { timestamps: true });

module.exports = 
mongoose.models.Schedule ||
mongoose.model("Schedule", scheduleSchema);