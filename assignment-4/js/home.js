// home.js - home page: loads products.json and builds the two product grids.

const hybridGrid = document.getElementById("hybrid-products");
const bestsellerGrid = document.getElementById("bestseller-products");
const QUICK_ADD_SIZE = "M";   // size used by the "Add to cart" button on cards

// Build the HTML for ONE product card (same markup as Assignment 2)
function createProductCard(product) {
    return `
        <article class="product-card">
            <a href="product.html?id=${product.id}" class="product-link">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                    <span class="product-badge">${product.badge}</span>
                </div>
                <div class="product-info">
                    <div class="product-name"><span>${product.name}</span><span>★ ${product.rating}</span></div>
                    <p>${product.fit} · ${product.color}</p>
                    <strong>US$${product.price}</strong>
                </div>
            </a>
            <button type="button" class="card-cart-button" data-id="${product.id}"
                    title="Adds size ${QUICK_ADD_SIZE}. Open the product to choose another size.">ADD TO CART</button>
        </article>`;
}

// Put the cards into a grid. map() turns each product into HTML text,
// join() glues all the texts together.
function renderGrid(gridElement, productList) {
    gridElement.innerHTML = productList.map(createProductCard).join("");
}

// Make every "Add to cart" button on the cards work
function setupAddToCartButtons(products) {
    const buttons = document.querySelectorAll(".card-cart-button");

    for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i];

        button.addEventListener("click", function () {
            const id = Number(button.dataset.id);
            const product = findProductById(products, id);

            addToCart(product, QUICK_ADD_SIZE, 1);

            // Small feedback on the button for 1 second
            button.textContent = "ADDED ✓";
            setTimeout(function () {
                button.textContent = "ADD TO CART";
            }, 1000);
        });
    }
}

// Start: fetch the JSON, then draw the page
loadProducts()
    .then(function (products) {
        // filter() splits the products into the two sections
        const hybridProducts = products.filter(function (product) {
            return product.section === "hybrid";
        });
        const bestsellerProducts = products.filter(function (product) {
            return product.section === "bestsellers";
        });

        renderGrid(hybridGrid, hybridProducts);
        renderGrid(bestsellerGrid, bestsellerProducts);
        setupAddToCartButtons(products);
    })
    .catch(function (error) {
        console.error(error);
        const message = '<p class="load-error">Sorry, products could not be loaded. ' +
                        'Open this site with a local server (e.g. VS Code Live Server).</p>';
        hybridGrid.innerHTML = message;
        bestsellerGrid.innerHTML = message;
    });
