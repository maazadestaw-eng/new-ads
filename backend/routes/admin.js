const express = require("express");
const router = express.Router();
const Ad = require("../models/Ad");
const Payment = require("../models/Payment");
const { getAdminStats } = require("../controllers/campaignController");
const { getAllUsers } = require("../controllers/adminController");


// 📊 Admin dashboard stats
router.get("/dashboard", getAdminStats);

// 👥 Get all users
router.get("/users", getAllUsers);


// optional simple test route
router.get("/", (req, res) => {
  res.json({ message: "Admin API working" });
});
// ✅ GET ALL ADS
router.get("/ads", async (req, res) => {
  try {
    const ads = await Ad.find().populate("campaign");
    res.json(ads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch("/ads/:id/status", async (req, res) => {
  try {
    const ad = await Ad.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    ).populate("campaign");

    if (!ad) {
      return res.status(404).json({ message: "Ad not found" });
    }

    res.json(ad);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/payments", async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("user", "name email role")
      .populate("ad");
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch("/payments/:id/status", async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    )
      .populate("user", "name email role")
      .populate("ad");

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    res.json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;
