// login.js - login.html: POST /api/auth/login, then save the JWT.
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const params = new URLSearchParams(window.location.search);

// Message shown after registering
if (params.get("registered") === "1") {
    document.getElementById("login-success").style.display = "block";
}

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    loginError.style.display = "none";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (email === "" || password === "") {
        loginError.textContent = "Please enter your email and password.";
        loginError.style.display = "block";
        return;
    }

    postJson("/api/auth/login", { email: email, password: password })
        .then(function (data) {
            saveLogin(data.token, data.name);
            // go back to checkout if the user came from there, otherwise home
            if (params.get("next") === "checkout.html") {
                window.location.href = "checkout.html";
            } else {
                window.location.href = "index.html";
            }
        })
        .catch(function (error) {
            loginError.textContent = error.message;     // e.g. "Invalid email or password"
            loginError.style.display = "block";
        });
});
