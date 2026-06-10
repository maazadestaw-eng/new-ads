const express = require("express");
const router = express.Router();

const {
  createCampaign,
  updateCampaign,
  deleteCampaign,
  getCampaigns,
  updateSchedule,
  getCampaignById,
  approveCampaign,
  rejectCampaign,
    getAdminStats,  
    getAllUsers,
} = require("../controllers/campaignController");

  
// 📌 CREATE
router.post("/", createCampaign);

// 📌 GET ALL
router.get("/", getCampaigns);

// 📌 GET ONE
router.get("/:id", getCampaignById);

// 📌 APPROVE
router.put("/:id/approve", approveCampaign);

// 📌 REJECT
router.put("/:id/reject", rejectCampaign);
router.get("/stats", getAdminStats);
router.get("/users", getAllUsers);
router.put("/:id", updateCampaign);       // EDIT
router.delete("/:id", deleteCampaign);
router.put("/:id/schedule", updateSchedule);
module.exports = router;