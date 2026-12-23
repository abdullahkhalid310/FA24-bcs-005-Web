// auth.js - custom middleware: lets the request through only with a valid JWT.
// Expected header:  Authorization: Bearer <token>
const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Please log in first" });
    }

    const token = header.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;   // later handlers can use req.userId
        next();
    } catch (error) {
        res.status(401).json({ message: "Invalid or expired token" });
    }
};
