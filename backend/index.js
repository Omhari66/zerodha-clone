const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoute = require("./Routes/AuthRoutes");
const { PositionsModel } = require("./Models/PositionsModel");
const { HoldingsModel } = require("./Models/HoldingsModel");
const { OrdersModel } = require("./Models/OrdersModel");

const app = express();
const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

// ✅ 1. CORS setup (allow both frontends)
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true, // 👈 allow cookies
  })
);

// ✅ 2. Middleware setup
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ✅ 3. DB Health Check Middleware
app.use((req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ success: false, message: "Our services are currently down for maintenance. Please try again later." });
  }
  next();
});

// ✅ 4. Routes
app.use("/", authRoute);

// 🟩 API routes for dashboard data
app.get("/allPositions", async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (err) {
    res.status(500).json({ message: "Error fetching positions" });
  }
});

app.get("/allHoldings", async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching holdings" });
  }
});

app.post("/newOrder", async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;
    const newOrder = new OrdersModel({ name, qty, price, mode });
    await newOrder.save();
    res.status(201).json({ message: "Order saved successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error saving order" });
  }
});

app.get("/allOrders", async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({});
    res.json(allOrders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching orders" });
  }
});

// ✅ 5. DB connection
mongoose.connection.on('disconnected', () => console.log('🔴 MongoDB Disconnected'));
mongoose.connection.on('reconnected', () => console.log('🟢 MongoDB Reconnected'));

mongoose
  .connect(uri)
  .then(() => {
    console.log("🟢 MongoDB Connected");
  })
  .catch((err) => {
    console.error("🔴 DB Connection Error:", err.message);
  });

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
