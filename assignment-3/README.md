# Gymshark E-Commerce Website – Assignment 3

A responsive, Gymshark-inspired men's e-commerce website developed as part of the Web Technologies course.

Assignment 3 extends the static website from Assignment 2 by introducing dynamic product loading, shopping cart functionality, quantity management and checkout form validation.

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5.3.8
- Bootstrap Icons
- JavaScript (Vanilla JS)
- JSON
- Fetch API
- LocalStorage

## Features

### 1. Dynamic Product Catalog
- Product information is stored in a separate `products.json` file.
- JavaScript Fetch API loads product data dynamically.
- Product cards are generated using JavaScript.
- Individual product pages display information based on the selected product.

### 2. Shopping Cart
- Add products to the shopping cart.
- Cart count updates automatically.
- Increase or decrease product quantities.
- Remove individual products.
- Automatically calculate subtotal and shipping charges.
- Cart data is saved using LocalStorage, so it remains available when navigating between pages.

### 3. Checkout and Form Validation
- Checkout form collects customer information.
- JavaScript Regular Expressions validate user inputs.
- Displays appropriate error messages for invalid information.
- Prevents order submission when required fields are invalid.
- Displays an order summary before placing an order.

### 4. Responsive Design
- Responsive layout using Bootstrap and custom CSS.
- Reuses the Gymshark-inspired design from Assignment 2.
- Includes product images, promotional banners and navigation elements.

## Project Structure

```text
assignment-3/
│
├── index.html
├── product.html
├── cart.html
├── checkout.html
├── products.json
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   ├── data.js
│   ├── cart.js
│   ├── home.js
│   ├── product-page.js
│   ├── cart-page.js
│   └── checkout.js
│
├── images/
│
└── videos/
```

## How to Run the Project

1. Clone or download the repository.
2. Open the `assignment-3` folder in Visual Studio Code.
3. Make sure the `images` and `videos` folders are present.
4. Install the Live Server extension if it is not already installed.
5. Right-click `index.html` and select **Open with Live Server**.
6. The website will open in your browser.

**Note:** Use a local development server because the Fetch API requires the project to run through HTTP rather than directly opening HTML files using `file://`.

## JavaScript Concepts Implemented

The project demonstrates the use of introductory JavaScript concepts, including:

- Functions and conditional statements.
- Arrays and objects.
- DOM manipulation.
- Event listeners.
- Fetch API and Promises.
- JSON data handling.
- Array methods: `map()`, `filter()` and `reduce()`.
- LocalStorage.
- Regular Expressions.
- Form validation.

## Important Notes

- The shopping cart uses browser LocalStorage to retain cart information.
- The project does not include a backend or database.
- No real payment gateway is integrated.
- Placing an order demonstrates client-side form validation and order processing only.

---

**Course:** Web Technologies  
**Project:** Gymshark Men's E-Commerce Website  
**Assignment:** 03