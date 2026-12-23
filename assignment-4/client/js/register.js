// register.js - register.html: checks the form, then POST /api/auth/register.
const registerForm = document.getElementById("register-form");
const registerError = document.getElementById("register-error");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    registerError.style.display = "none";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    // Simple checks in the browser (the server checks again)
    let message = "";
    if (name === "" || email === "" || password === "") {
        message = "Please fill in all fields.";
    } else if (!emailRegex.test(email)) {
        message = "Please enter a valid email.";
    } else if (password.length < 6) {
        message = "Password must be at least 6 characters.";
    }

    if (message !== "") {
        registerError.textContent = message;
        registerError.style.display = "block";
        return;
    }

    postJson("/api/auth/register", { name: name, email: email, password: password })
        .then(function () {
            window.location.href = "login.html?registered=1";   // 201 Created
        })
        .catch(function (error) {
            registerError.textContent = error.message;           // e.g. "Email is already registered"
            registerError.style.display = "block";
        });
});
