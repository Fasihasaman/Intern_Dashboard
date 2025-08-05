const jwt = require("jsonwebtoken");
const User = require("../models/User");
const JWT_SECRET = process.env.JWT_SECRET;

module.exports = async (req, res, next) => {
    const token = req.headers.authorization;

    try {
        const { userId } = jwt.verify(token, JWT_SECRET);
        req.user = await User.findById(userId);
        next();
    } catch {
        res.status(401).json({ error: "Unauthorized" });
    }
};
