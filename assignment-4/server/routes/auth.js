// auth.js - POST /api/auth/register and POST /api/auth/login
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

router.post("/register", async function (req, res) {
    try {
        const body = req.body || {};
        const name = body.name;
        const email = body.email;
        const password = body.password;

        // Missing fields -> 400. (typeof check also blocks tricks like {"$gt": ""})
        if (!name || !email || !password || typeof name !== "string" ||
            typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({ message: "Name, email and password are required" });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        const cleanEmail = email.trim().toLowerCase();

        // Duplicate email -> 400
        const existingUser = await User.findOne({ email: cleanEmail });
        if (existingUser) {
            return res.status(400).json({ message: "Email is already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);   // 10 = salt rounds
        await User.create({ name: name.trim(), email: cleanEmail, password: hashedPassword });

        res.status(201).json({ message: "Account created" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/login", async function (req, res) {
    try {
        const body = req.body || {};
        const email = body.email;
        const password = body.password;

        if (!email || !password || typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email: email.trim().toLowerCase() });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Compare typed password with the stored hash
        const passwordMatches = await bcrypt.compare(password, user.password);
        if (!passwordMatches) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Create the token that proves who the user is
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "2h" });

        res.status(200).json({ token: token, name: user.name });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
