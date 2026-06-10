// controllers/paymentController.js
const Payment = require("../models/Payment");

exports.createPayment = async (req, res) => {
  const payment = await Payment.create({
    ...req.body,
    user: req.user
  });
  res.json(payment);
};

exports.getPayments = async (req, res) => {
  const payments = await Payment.find()
    .populate("user", "name")
    .populate("ad", "title");

  res.json(payments);
};