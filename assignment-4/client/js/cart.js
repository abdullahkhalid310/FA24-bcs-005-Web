// cart.js - cart logic shared by ALL pages (loaded on every page).
//
// The cart is an array called "cart" kept in memory while the page runs.
// Every time it changes we also copy it into localStorage, because a normal
// JavaScript variable is lost when the user goes to another page.

const CART_KEY = "gymsharkCart";
const FREE_SHIPPING_LIMIT = 100;   // matches the announcement bar
const SHIPPING_COST = 5;
const MAX_QUANTITY = 10;

// Each cart item looks like:
// { id: 1, name: "...", price: 35, image: "images/product1.webp", size: "M", quantity: 2 }
let cart = loadCartFromStorage();

// ----- Saving and loading -----

function loadCartFromStorage() {
    const savedText = localStorage.getItem(CART_KEY);
    if (savedText === null) {
        return [];                       // nothing saved yet
    }
    try {
        return JSON.parse(savedText);    // text -> array
    } catch (error) {
        return [];                       // saved data was broken
    }
}

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));  // array -> text
    updateCartCount();
}

// ----- Changing the cart -----

// Add a product. If the same product + size is already in the cart,
// just increase its quantity instead of adding a duplicate row.
function addToCart(product, size, quantity) {
    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id && cart[i].size === size) {
            cart[i].quantity = cart[i].quantity + quantity;
            if (cart[i].quantity > MAX_QUANTITY) {
                cart[i].quantity = MAX_QUANTITY;
            }
            found = true;
        }
    }

    if (!found) {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size,
            quantity: quantity
        });
    }

    saveCart();
}

// Change quantity of one item by +1 or -1 (uses map)
function changeQuantity(id, size, change) {
    cart = cart.map(function (item) {
        if (item.id === id && item.size === size) {
            const newQuantity = item.quantity + change;
            // keep quantity between 1 and MAX_QUANTITY
            if (newQuantity >= 1 && newQuantity <= MAX_QUANTITY) {
                item.quantity = newQuantity;
            }
        }
        return item;
    });
    saveCart();
}

// Remove one item (uses filter: keep everything EXCEPT that item)
function removeFromCart(id, size) {
    cart = cart.filter(function (item) {
        return !(item.id === id && item.size === size);
    });
    saveCart();
}

function clearCart() {
    cart = [];
    saveCart();
}

// ----- Calculations (uses reduce) -----

// Total number of items, e.g. 2 tanks + 1 hoodie = 3
function getCartItemCount() {
    return cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);
}

// Sum of price x quantity for every item
function getSubtotal() {
    return cart.reduce(function (total, item) {
        return total + item.price * item.quantity;
    }, 0);
}

// Free shipping over $100 (as in the announcement bar), otherwise $5
function getShipping(subtotal) {
    if (subtotal === 0 || subtotal >= FREE_SHIPPING_LIMIT) {
        return 0;
    }
    return SHIPPING_COST;
}

function formatPrice(amount) {
    return "US$" + amount.toFixed(2);
}

// ----- Header badge -----

// Shows the number of items on the bag icon in the navbar
function updateCartCount() {
    const badge = document.getElementById("cart-count");
    if (badge === null) {
        return;
    }
    const count = getCartItemCount();
    badge.textContent = count;
    if (count > 0) {
        badge.style.display = "flex";
    } else {
        badge.style.display = "none";
    }
}

// Run once when the page loads
updateCartCount();
