const express = require("express");
const router = express.Router();
const User = require("../models/User"); // Adjust path if needed

// ✅ Route fixed here:
router.post("/", async (req, res) => {
    console.log("📥 Request received:", req.body); // Add this
    const { email, amount } = req.body;



    try {
        if (!email || !amount) {
            return res.status(400).json({ message: "Email and amount required" });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.donationRaised += amount;
        await user.save();

        res.status(200).json({ donationRaised: user.donationRaised });
    } catch (error) {
        console.error("❌ Error in donation route:", error);
        res.status(500).json({ message: "Server error" });
    }
});



module.exports = router;
