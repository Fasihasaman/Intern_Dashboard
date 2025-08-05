require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.error("❌ MongoDB Error:", err));

// Routes
app.use("/api", require("./routes/auth")); // for signup & login
app.use("/api", require("./routes/user")); // for getting user info
app.use("/api/dashboard", require("./routes/dashboard")); // for dashboard data
app.use("/api/leaderboard", require("./routes/leaderboard")); // for leaderboard data
app.use('/api/donate', require("./routes/donate"));

// Test route
app.get("/", (req, res) => {
    res.send("🎯 Intern Dashboard API is Running");
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
