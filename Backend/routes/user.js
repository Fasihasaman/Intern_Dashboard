const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");

router.get("/me", authMiddleware, async (req, res) => {
    const user = req.user;
    res.json({
        name: user.name,
        referralCode: user.referralCode,
        donationsRaised: user.donationsRaised
    });
});

module.exports = router;
