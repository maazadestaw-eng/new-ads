const express = require("express");
const router = express.Router();
const Schedule = require("../models/Schedule");

// CREATE SCHEDULE (Admin)
router.post("/", async (req, res) => {
  try {
    const newSchedule = new Schedule(req.body);
    const saved = await newSchedule.save();

    // 🔥 REAL-TIME EVENT
    const io = req.app.get("io");
    io.emit("scheduleCreated", saved);

    res.json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL
router.get("/", async (req, res) => {
  const data = await Schedule.find();
  res.json(data);
});

module.exports = router;