const express = require("express");
const router = express.Router();

const {
  getAdvertiserDeals,
  applyDeal,
} = require("../controllers/dealController");

// ADMIN: apply deal
router.post("/apply", applyDeal);

// ADVERTISER: see deals
router.get("/advertiser/:id", getAdvertiserDeals);

module.exports = router;