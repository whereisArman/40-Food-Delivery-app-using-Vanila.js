// Backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/authRoute");

const app = express();
app.use(cors());
app.use(express.json());  

// Routes
app.use("/api/auth", authRoutes);

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/foodDeliveryDB") // Use a new DB
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB connection failed:", err));

app.listen(5000, () => console.log("Server running on port 5000"));
