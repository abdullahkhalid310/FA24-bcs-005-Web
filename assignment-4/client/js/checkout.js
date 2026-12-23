// checkout.js - checkout.html: order summary + form validation with regular expressions.

const checkoutForm = document.getElementById("checkout-form");
const checkoutArea = document.getElementById("checkout-area");
const orderSuccess = document.getElementById("order-success");
const emptyCartWarning = document.getElementById("empty-cart-warning");
const loginWarning = document.getElementById("login-warning");
const orderError = document.getElementById("order-error");
const userInfo = document.getElementById("user-info");

// ----- Regular expressions -----
// Name: starts with a letter, then letters/spaces/dots/hyphens/apostrophes, 2-50 characters
const namePattern = /^[A-Za-z][A-Za-z\s.'-]{1,49}$/;
// Email: something@something.something (no spaces)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Phone: optional +, then 10 to 15 digits (spaces and dashes are removed before testing)
const phonePattern = /^\+?[0-9]{10,15}$/;
// Address: at least 10 characters
const addressPattern = /^.{10,}$/;

// ----- Order summary on the right side -----
function showOrderSummary() {
    const listBox = document.getElementById("order-items");

    // map() builds one line per cart item
    listBox.innerHTML = cart.map(function (item) {
        return `
            <div class="order-line">
                <span>${item.name} (${item.size}) x ${item.quantity}</span>
                <span>${formatPrice(item.price * item.quantity)}</span>
            </div>`;
    }).join("");

    const subtotal = getSubtotal();
    const shipping = getShipping(subtotal);

    document.getElementById("order-subtotal").textContent = formatPrice(subtotal);
    if (shipping === 0) {
        document.getElementById("order-shipping").textContent = "FREE";
    } else {
        document.getElementById("order-shipping").textContent = formatPrice(shipping);
    }
    document.getElementById("order-total").textContent = formatPrice(subtotal + shipping);
}

// ----- Validation helper -----
// Tests one value against a pattern. Shows a red error under the input if wrong.
// Returns true if valid, false if not.
function validateField(input, value, pattern, emptyMessage, invalidMessage) {
    const errorBox = document.getElementById(input.id + "-error");
    let message = "";

    if (value === "") {
        message = emptyMessage;                // nothing typed
    } else if (!pattern.test(value)) {         // typed, but wrong format
        message = invalidMessage;
    }

    if (message !== "") {
        input.classList.add("is-invalid");     // Bootstrap red border
        errorBox.textContent = message;
        return false;
    }

    input.classList.remove("is-invalid");
    input.classList.add("is-valid");           // Bootstrap green border
    errorBox.textContent = "";
    return true;
}

// ----- When the form is submitted -----
checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the browser from submitting; we check first

    orderError.style.display = "none";

    // Cannot order with an empty cart
    if (cart.length === 0) {
        emptyCartWarning.style.display = "block";
        return;
    }

    // Must be logged in (the server also checks the token)
    if (getToken() === null) {
        loginWarning.style.display = "block";
        return;
    }

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const addressInput = document.getElementById("address");

    // Remove spaces and dashes from phone so "0300 123-4567" also works
    const cleanPhone = phoneInput.value.replace(/[\s-]/g, "");

    // Check ALL fields (so every error is shown at once)
    const nameOk = validateField(nameInput, nameInput.value.trim(), namePattern,
        "Please enter your full name.",
        "Name must be 2-50 characters and use letters only.");
    const emailOk = validateField(emailInput, emailInput.value.trim(), emailPattern,
        "Please enter your email.",
        "Enter a valid email, e.g. name@example.com");
    const phoneOk = validateField(phoneInput, cleanPhone, phonePattern,
        "Please enter your phone number.",
        "Enter 10-15 digits, optionally starting with +, e.g. +923001234567");
    const addressOk = validateField(addressInput, addressInput.value.trim(), addressPattern,
        "Please enter your address.",
        "Address must be at least 10 characters.");

    // If anything is invalid, stop here: the order is NOT placed
    if (!nameOk || !emailOk || !phoneOk || !addressOk) {
        return;
    }

    // All valid: send the order to the server.
    // Cart items are sent as productId + size + quantity (the server looks up the price).
    const orderData = {
        customer: {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: cleanPhone,
            address: addressInput.value.trim()
        },
        items: cart.map(function (item) {
            return { productId: item.id, size: item.size, quantity: item.quantity };
        })
    };

    fetch("/api/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + getToken()      // the JWT from login
        },
        body: JSON.stringify(orderData)
    })
        .then(function (response) {
            return response.json().then(function (data) {
                if (response.status === 401) {
                    logout();                               // token missing/expired
                    loginWarning.style.display = "block";
                    userInfo.style.display = "none";
                    throw new Error("Your session expired. Please log in again.");
                }
                if (!response.ok) {
                    throw new Error(data.message || "Order failed");
                }
                return data;
            });
        })
        .then(function (order) {
            // 201 Created: order saved in MongoDB
            document.getElementById("success-name").textContent = orderData.customer.name;
            clearCart();
            checkoutArea.style.display = "none";
            orderSuccess.style.display = "block";
        })
        .catch(function (error) {
            orderError.textContent = error.message;
            orderError.style.display = "block";
        });
});

showOrderSummary();
if (cart.length === 0) {
    emptyCartWarning.style.display = "block";
}

// ----- Login status -----
if (getToken() === null) {
    loginWarning.style.display = "block";
} else {
    userInfo.style.display = "block";
    document.getElementById("user-name").textContent = getUserName();
    document.getElementById("logout-link").addEventListener("click", function (event) {
        event.preventDefault();
        logout();
        window.location.reload();
    });
}
