// cart-page.js - cart.html: lists the cart, changes quantity, removes items, shows totals.

const cartItemsBox = document.getElementById("cart-items");
const cartEmptyBox = document.getElementById("cart-empty");
const cartSummaryBox = document.getElementById("cart-summary");

// HTML for one row of the cart
function createCartRow(item) {
    return `
        <div class="cart-row">
            <img src="${item.image}" alt="${item.name}" class="cart-row-image">
            <div class="cart-row-info">
                <a href="product.html?id=${item.id}" class="cart-row-name">${item.name}</a>
                <p>Size: ${item.size}</p>
                <p>${formatPrice(item.price)}</p>
                <div class="quantity-controls">
                    <button type="button" data-action="decrease" data-id="${item.id}" data-size="${item.size}">-</button>
                    <span>${item.quantity}</span>
                    <button type="button" data-action="increase" data-id="${item.id}" data-size="${item.size}">+</button>
                </div>
            </div>
            <div class="cart-row-total">
                <strong>${formatPrice(item.price * item.quantity)}</strong>
                <button type="button" class="remove-button" data-action="remove" data-id="${item.id}" data-size="${item.size}">Remove</button>
            </div>
        </div>`;
}

// Draw the whole cart page from the "cart" array
function showCart() {
    // Empty cart: show message, hide the summary
    if (cart.length === 0) {
        cartItemsBox.innerHTML = "";
        cartEmptyBox.style.display = "block";
        cartSummaryBox.style.display = "none";
        return;
    }

    cartEmptyBox.style.display = "none";
    cartSummaryBox.style.display = "block";

    // map() turns every cart item into a row of HTML
    cartItemsBox.innerHTML = cart.map(createCartRow).join("");

    // Totals (calculated with reduce inside cart.js)
    const subtotal = getSubtotal();
    const shipping = getShipping(subtotal);
    const total = subtotal + shipping;

    document.getElementById("summary-count").textContent = getCartItemCount();
    document.getElementById("summary-subtotal").textContent = formatPrice(subtotal);
    if (shipping === 0) {
        document.getElementById("summary-shipping").textContent = "FREE";
    } else {
        document.getElementById("summary-shipping").textContent = formatPrice(shipping);
    }
    document.getElementById("summary-total").textContent = formatPrice(total);
}

// One click listener for the whole list (event delegation):
// we check which button was clicked using its data-action attribute.
cartItemsBox.addEventListener("click", function (event) {
    const button = event.target;
    const action = button.dataset.action;

    if (action === undefined) {
        return;   // clicked something that is not one of our buttons
    }

    const id = Number(button.dataset.id);
    const size = button.dataset.size;

    if (action === "increase") {
        changeQuantity(id, size, 1);
    } else if (action === "decrease") {
        changeQuantity(id, size, -1);
    } else if (action === "remove") {
        removeFromCart(id, size);
    }

    showCart();   // draw again with the new data
});

showCart();
