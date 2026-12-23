// product-page.js - product.html: shows ONE product chosen by the URL (?id=3)

const sizeSelect = document.getElementById("size");
const sizeError = document.getElementById("size-error");
const cartMessage = document.getElementById("cart-message");
const addButton = document.getElementById("add-to-cart-button");

// Read the id from the address bar: product.html?id=3 -> 3 (default 1)
const params = new URLSearchParams(window.location.search);
let productId = Number(params.get("id"));
if (!productId) {
    productId = 1;
}

// Fill the existing page elements with the product's data
function showProduct(product) {
    document.title = product.name + " | Gymshark";
    document.getElementById("breadcrumb-name").textContent = product.name;
    document.getElementById("product-image").src = product.image;
    document.getElementById("product-image").alt = product.name;
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-rating").textContent = product.rating;
    document.getElementById("product-price").textContent = "US$" + product.price;
    document.getElementById("product-description").textContent = product.description;
    document.getElementById("product-details").textContent =
        product.fit + " · " + product.color + ". " + product.description;
}

function setupAddButton(product) {
    addButton.addEventListener("click", function () {
        cartMessage.textContent = "";

        // The user must choose a size first
        if (sizeSelect.value === "") {
            sizeError.textContent = "Please select a size before adding to cart.";
            return;
        }
        sizeError.textContent = "";

        addToCart(product, sizeSelect.value, 1);
        cartMessage.innerHTML = 'Added to cart! <a href="cart.html">View cart</a>';
    });
}

// Ask the API for just this one product
loadProduct(productId)
    .then(function (product) {
        showProduct(product);
        setupAddButton(product);
    })
    .catch(function (error) {
        console.error(error);
        let text = "Sorry, the product could not be loaded. Is the server running?";
        if (error.message === "Product not found") {
            text = "Product not found.";
        }
        document.getElementById("product-section").innerHTML =
            '<p class="load-error">' + text + ' <a href="index.html">Back to home</a></p>';
    });
