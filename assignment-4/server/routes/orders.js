// orders.js - POST /api/orders (login required: auth middleware runs first)
const express = require("express");
const auth = require("../middleware/auth");
const Product = require("../models/Product");
const Order = require("../models/Order");
const router = express.Router();

router.post("/", auth, async function (req, res) {
    try {
        const body = req.body || {};
        const customer = body.customer;
        const cartItems = body.items;

        // Check delivery details
        if (!customer || !customer.name || !customer.email || !customer.phone || !customer.address) {
            return res.status(400).json({ message: "Customer name, email, phone and address are required" });
        }
        // Check cart
        if (!Array.isArray(cartItems) || cartItems.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        // Build the order items. Prices are taken from the DATABASE, not from the browser,
        // so a user cannot change the price by editing the request.
        const orderItems = [];
        let subtotal = 0;

        for (let i = 0; i < cartItems.length; i++) {
            const cartItem = cartItems[i];
            const quantity = Number(cartItem.quantity);

            if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10 || !cartItem.size) {
                return res.status(400).json({ message: "Invalid quantity or size in cart" });
            }

            const product = await Product.findOne({ id: Number(cartItem.productId) });
            if (!product) {
                return res.status(400).json({ message: "Product not found: " + cartItem.productId });
            }

            orderItems.push({
                productId: product.id,
                name: product.name,
                size: String(cartItem.size),
                price: product.price,
                quantity: quantity
            });
            subtotal = subtotal + product.price * quantity;
        }

        // Same shipping rule as the website: free over $100, otherwise $5
        let shipping = 5;
        if (subtotal >= 100) {
            shipping = 0;
        }

        const order = await Order.create({
            userId: req.userId,
            customer: {
                name: String(customer.name),
                email: String(customer.email),
                phone: String(customer.phone),
                address: String(customer.address)
            },
            items: orderItems,
            total: subtotal + shipping
        });

        res.status(201).json(order);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
