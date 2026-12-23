// data.js - gets products from the Express API (MongoDB) using the Fetch API.

// GET /api/products -> array of all products
function loadProducts() {
    return fetch("/api/products")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Could not load products (status " + response.status + ")");
            }
            return response.json();
        });
}

// GET /api/products/3 -> one product (404 if it does not exist)
function loadProduct(id) {
    return fetch("/api/products/" + id)
        .then(function (response) {
            if (response.status === 404) {
                throw new Error("Product not found");
            }
            if (!response.ok) {
                throw new Error("Could not load product (status " + response.status + ")");
            }
            return response.json();
        });
}

// Find one product in an array by its id (simple loop)
function findProductById(products, id) {
    for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            return products[i];
        }
    }
    return null;
}
