// Product.js - shape of a product document (same fields as the old products.json).
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true },   // simple number used in URLs (?id=3)
    name: { type: String, required: true },
    rating: Number,
    fit: String,
    color: String,
    price: { type: Number, required: true },
    image: String,
    badge: String,
    section: String,
    description: String
});

module.exports = mongoose.model("Product", productSchema);
