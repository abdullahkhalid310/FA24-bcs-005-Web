// auth.js - small helpers for the login token (JWT) kept in localStorage.

function getToken() {
    return localStorage.getItem("token");       // null if not logged in
}

function getUserName() {
    return localStorage.getItem("userName");
}

function saveLogin(token, name) {
    localStorage.setItem("token", token);
    localStorage.setItem("userName", name);
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
}

// Sends JSON to the API and returns the JSON answer.
// If the server replies with an error status (400, 401...), it throws an Error with the server's message.
function postJson(url, data) {
    return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    }).then(function (response) {
        return response.json().then(function (body) {
            if (!response.ok) {
                throw new Error(body.message || "Request failed");
            }
            return body;
        });
    });
}
