const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const products = [
  { id: 1, name: "Wireless Mouse", category: "Electronics", price: 1800, inStock: true },
  { id: 2, name: "Mechanical Keyboard", category: "Electronics", price: 7500, inStock: true },
  { id: 3, name: "Notebook (200 pages)", category: "Stationery", price: 350, inStock: true },
  { id: 4, name: "Water Bottle", category: "Accessories", price: 1200, inStock: false },
  { id: 5, name: "Desk Lamp", category: "Home", price: 2600, inStock: true },
];

// The page is served from the same origin, so no CORS setup is needed
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
