const express = require("express");
const router = express.Router();

const {
  createAd,
  getAds,
  approveAd,
  updateAdStatus,
} = require("../controllers/adController");

router.post("/", createAd);
router.get("/", getAds);
router.put("/approve/:id", approveAd);
router.patch("/:id/status", updateAdStatus);

module.exports = router;
