const Ad = require("../models/Ad");

exports.createAd = async (req, res) => {
  try {
    const ad = await Ad.create(req.body);

    res.status(201).json(ad);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAds = async (req, res) => {
  try {
    const ads = await Ad.find().populate("campaign");

    res.json(ads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.approveAd = async (req, res) => {
  try {
    const ad = await Ad.findByIdAndUpdate(
      req.params.id,
      {
        status: "Approved",
      },
      {
        new: true,
      }
    );

    res.json(ad);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateAdStatus = async (req, res) => {
  try {
    const ad = await Ad.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!ad) {
      return res.status(404).json({ message: "Ad not found" });
    }

    res.json(ad);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
