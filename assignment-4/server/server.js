// server.js - starts Express, connects to MongoDB, mounts the routes.
require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const logger = require("./middleware/logger");

if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    console.error("Missing MONGO_URI or JWT_SECRET. Copy .env.example to .env and fill it in.");
    process.exit(1);
}

const app = express();

app.use(express.json());   // lets us read JSON request bodies (req.body)
app.use(logger);           // our own middleware: prints every request

app.use("/api/products", require("./routes/products"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/orders", require("./routes/orders"));

// Unknown /api URL -> 404 JSON
app.use("/api", function (req, res) {
    res.status(404).json({ message: "API route not found" });
});

// Serve the frontend (client folder) so everything runs on http://localhost:3000
app.use(express.static(path.join(__dirname, "..", "client")));

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
    .then(function () {
        console.log("MongoDB connected");
        app.listen(PORT, function () {
            console.log("Server running at http://localhost:" + PORT);
        });
    })
    .catch(function (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    });
