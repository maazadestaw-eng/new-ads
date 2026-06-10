const Campaign = require("../models/campaign");

// 💰 Pricing
const PRICING = {
  TV: 200,
  Radio: 100,
  Website: 50,
};

// ✅ CREATE CAMPAIGN
const createCampaign = async (req, res) => {
  try {
    const {
      title,
      description,
      budget,
      advertiser,
      platform,
      startDate,
      endDate,
      adContent,
      paymentMethod,
    } = req.body;

    // ❌ VALIDATION
    if (!title || !advertiser) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // 📅 DATE CALCULATION
    const start = new Date(startDate);
    const end = new Date(endDate);

    const days = Math.max(
      1,
      Math.ceil((end - start) / (1000 * 60 * 60 * 24))
    );

    // 📢 COUNT USER ADS
    const totalAds = await Campaign.countDocuments({ advertiser });

    // 💰 PRICE CALCULATION
    let basePrice = (PRICING[platform] || 50) * days;

    let discount = 0;
    if (totalAds >= 10) discount = 0.3;
    else if (totalAds >= 5) discount = 0.2;
    else if (totalAds >= 3) discount = 0.1;

    const totalCost = basePrice - basePrice * discount;

    // 💳 PAYMENT STATUS
    const paymentStatus =
      paymentMethod === "Cash" ? "pending" : "paid";

    // 💾 SAVE
    const campaign = await Campaign.create({
      title,
      description,
      budget,
      advertiser,
      platform,
      startDate,
      endDate,
      adContent,
      paymentMethod,
      paymentStatus,
      days,
      totalCost,
      status: "pending",
    });

    res.status(201).json({
      message: "Campaign created successfully",
      campaign,
      totalAdsBefore: totalAds,
      discount: discount * 100 + "%",
      totalCost,
    });

  } catch (err) {
    console.log("CREATE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ GET ALL CAMPAIGNS
const getCampaigns = async (req, res) => {
   try {
    const { advertiser } = req.query;

    let query = {};
    if (advertiser) {
      query.advertiser = advertiser;
    }

    const campaigns = await Campaign.find(query).sort({ createdAt: -1 });

    res.json(campaigns);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const updateCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }

    res.json(campaign);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// ✅ GET SINGLE CAMPAIGN
const getCampaignById = async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }
    res.json(campaign);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ APPROVE CAMPAIGN
const approveCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );
    res.json(campaign);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const deleteCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndDelete(req.params.id);

    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }

    res.json({ message: "Campaign deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// ✅ REJECT CAMPAIGN
const rejectCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    res.json(campaign);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const getAdminStats = async (req, res) => {
  res.json({ message: "Admin stats working" });
};

const getAllUsers = async (req, res) => {
  res.json({ message: "All users working" });
};
const updateSchedule = async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndUpdate(
      req.params.id,
      { scheduleDate: req.body.scheduleDate },
      { new: true }
    );

    res.json(campaign);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// ✅ EXPORT
module.exports = {
  createCampaign,
  getCampaigns,
  getCampaignById,
  approveCampaign,
  rejectCampaign,
  updateCampaign,
  deleteCampaign,
  updateSchedule,

  getAdminStats,
  getAllUsers,
};