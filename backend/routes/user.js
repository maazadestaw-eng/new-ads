// routes/userRoutes.js
const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/roleMiddleware");
const { getUsers } = require("../controllers/userController");

router.get("/", getUsers);

module.exports = router;