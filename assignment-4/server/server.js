
const express = require("express");

const app = express();

app.use(express.json());

// Custom request logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});


// Temporary product data
let products = [
    { id: 1, name: "Training T-Shirt", price: 35, category: "Hybrid" },
    { id: 2, name: "Training Shorts", price: 40, category: "Bestsellers" },
    { id: 3, name: "Gym Hoodie", price: 55, category: "Hybrid" }
];

// Home route
app.get("/", (req, res) => {
    res.send("Assignment 4 Backend is running!");
});

// 1. GET all products
app.get("/api/products", (req, res) => {
    res.status(200).json(products);
});

// 2. GET a single product
app.get("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
});

// 3. POST - Add a new product
app.post("/api/products", (req, res) => {
    const { name, price, category } = req.body;

    if (!name || typeof price !== "number" || !category) {
        return res.status(400).json({ message: "Invalid product data" });
    }

    const newProduct = {
        id: products.length > 0
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,
        name,
        price,
        category
    };

    products.push(newProduct);

    res.status(201).json(newProduct);
});

// 4. PUT - Update a product
app.put("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    const { name, price, category } = req.body;

    if (!name || typeof price !== "number" || !category) {
        return res.status(400).json({ message: "Invalid product data" });
    }

    product.name = name;
    product.price = price;
    product.category = category;

    res.status(200).json(product);
});

// 5. DELETE - Remove a product
app.delete("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const productExists = products.some(p => p.id === id);

    if (!productExists) {
        return res.status(404).json({ message: "Product not found" });
    }

    products = products.filter(p => p.id !== id);

    res.status(200).json({ message: "Product deleted successfully" });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
