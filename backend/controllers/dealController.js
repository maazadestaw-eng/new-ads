const Deal = require("../models/Deal");
const Campaign = require("../models/campaign");

const applyDeal = async (req, res) => {
  try {
    const { campaignId, discount, adminNote } = req.body;

    const campaign = await Campaign.findById(campaignId);

    if (!campaign) {
      return res.status(404).json({ message: "Campaign not found" });
    }

    const deal = await Deal.create({
      campaign: campaignId,
      advertiser: campaign.advertiser,
      discount,
      adminNote,
    });

    res.json(deal);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};
const getAdvertiserDeals = async (req, res) => {
  try {
    const deals = await Deal.find({
      advertiser: req.params.id,
    }).populate("campaign");

    res.json(deals);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
module.exports = {
  
  applyDeal,
  getAdvertiserDeals
};
