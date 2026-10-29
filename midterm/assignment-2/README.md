Midterm Web Technology Assignment
Student Information
Name: Abdullah Khalid
Roll Number: fa24-bcs-005
N: 5
BP: 605px
H: 35° (accent colour: hsl(35, 70%, 45%))
K: 5
Max adds per product: (N mod 4) + 2 = 3
Delivery window: 5 days after the exam date
Files Changed
index.html — Added the Shop by Category mega-menu, added "Add to Cart" buttons to the product cards, turned the cart icon into a toggle for the mini-cart panel (with a badge), and linked midterm/script.js.
css/style.css — Added styling for the desktop mega-menu, mobile accordion, layout, and hover/focus behavior, plus styling for the cart badge, mini-cart panel, and "Add to Cart" buttons.
midterm/checkout.html — Created a checkout form with HTML5 validation, Contact and Delivery fieldsets, and responsive CSS Grid layout.
midterm/script.js — Created the cart logic: badge count, mini-cart panel, remove buttons, total, and per-product limit.
midterm/README.md — Documented student information, changed files, tasks, and AI tools used.
Task 1 — Shop by Category Mega-Menu

Added a desktop mega-menu with five columns, each containing a heading and category links. Used CSS hover and keyboard-focus behavior to open the panel without custom JavaScript.

Added a mobile accordion using HTML <details> and <summary> elements inside the Bootstrap hamburger menu. Used CSS media queries to switch between desktop and mobile layouts at 605px.

Task 2 — Checkout Form with HTML5 Validation

Created a checkout page with Contact and Delivery fieldsets, labelled inputs, a city dropdown, and a delivery date field. Used HTML5 attributes such as required, type="email", pattern, min, and max for validation. The phone field only accepts the format 03XX-XXXXXXX, and the delivery date must fall between the exam date and 5 days after it.

Used CSS Grid for the responsive layout: the fieldsets sit side by side from 605px and wider, with labels in a left column, and stack into one column with labels above inputs below 605px. The submit button is full width at every size. Used the :user-invalid selector to display red borders and short error messages only after the user has interacted with a field. No JavaScript was used for form validation.

Task 3 — JavaScript Cart Badge and Mini Cart

Added an "Add to Cart" button to every product card. Plain JavaScript reads the product name and price from the card itself and pushes each item into a cart array. The cart icon in the navbar shows a badge with the number of items.

Clicking the cart icon opens a mini-cart panel under it, listing each item with its price and a "Remove" button. The total is calculated with reduce(). Removing an item updates the list, total, and badge immediately, and clicking the cart icon again closes the panel. The panel also has a link to the checkout page.

Each product can be added at most 3 times. After that, its button changes to "Limit reached" and is disabled until one of that product is removed. Products are identified by their image path, since some cards share the same name.

AI Tools Used
ChatGPT — Used for guidance, code explanations, debugging, and assistance with the assignment.
Claude — Used to help write the checkout form, the cart script, and the related CSS, and to draft this README.