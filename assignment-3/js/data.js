// data.js - loads the product list from products.json using the Fetch API.
// Used by the home page and the product page.

// fetch() returns a Promise. We return it so the page can use .then() on it.
function loadProducts() {
    return fetch("products.json")
        .then(function (response) {
            // response.ok is false for errors like 404 (file not found)
            if (!response.ok) {
                throw new Error("Could not load products.json (status " + response.status + ")");
            }
            // Convert the JSON text into a JavaScript array of objects
            return response.json();
        });
}

// Find one product in the array by its id (simple loop)
function findProductById(products, id) {
    for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            return products[i];
        }
    }
    return null; // not found
}
