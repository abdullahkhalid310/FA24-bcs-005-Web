// products.js - GET /api/products and GET /api/products/:id
const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// All products
router.get("/", async function (req, res) {
    try {
        const products = await Product.find().sort({ id: 1 });
        res.status(200).json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// One product by its number id
router.get("/:id", async function (req, res) {
    try {
        const id = Number(req.params.id);

        // "abc" or "2.5" is an invalid id -> 404
        if (!Number.isInteger(id)) {
            return res.status(404).json({ message: "Product not found" });
        }

        const product = await Product.findOne({ id: id });
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
