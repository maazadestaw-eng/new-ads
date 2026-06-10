// middleware/roleMiddleware.js
const User = require("../models/User");

module.exports = async (req, res, next) => {
  const user = await User.findById(req.user);
  if (user.role !== "admin") {
    return res.status(403).json({ msg: "Access denied" });
  }
  next();
};