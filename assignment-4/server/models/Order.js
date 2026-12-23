// Order.js - one placed order: who ordered, delivery details, items and total.
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    customer: {
        name: String,
        email: String,
        phone: String,
        address: String
    },
    items: [{
        productId: Number,
        name: String,
        size: String,
        price: Number,
        quantity: Number
    }],
    total: Number,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);
