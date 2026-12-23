// seed.js - run once with "npm run seed": copies products.json into MongoDB.
require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");
const products = require("./products.json");

mongoose.connect(process.env.MONGO_URI)
    .then(async function () {
        await Product.deleteMany({});             // clear old products so we don't get duplicates
        await Product.insertMany(products);
        console.log("Seeded " + products.length + " products");
        await mongoose.disconnect();
    })
    .catch(function (error) {
        console.error("Seed failed:", error.message);
        process.exit(1);
    });
