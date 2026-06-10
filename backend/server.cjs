require("dotenv").config();

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const campaignRoutes = require("./routes/campaignRoutes");
const userRoutes = require("./routes/user");
const adminRoutes = require("./routes/admin");
const advertiserRoutes = require("./routes/advertiser");
const publicRoutes = require("./routes/public");
const adRoutes = require("./routes/adRoutes");
const scheduleRoutes = require("./routes/scheduleRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.set("io", io);

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/advertiser", advertiserRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/campaigns", campaignRoutes);
app.use("/api/ads", adRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/deals", require("./routes/dealsRoutes"));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});