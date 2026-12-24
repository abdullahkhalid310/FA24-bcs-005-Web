# Gymshark Store — Web Technologies Lab Final

- Name: Abdullah Khalid
- Registration: FA24-BCS-005
- N = 5, P = 8, S = 5, L = 7 (set in `config.js`)

## Run
Requires Node.js 20+ and MongoDB (local or Atlas).

1. `npm install`
2. Copy `.env.example` to `.env` and fill it in.
3. `npm run seed` (deletes all products, then inserts 8)
4. `npm start`, then open http://localhost:3000

| Variable | Meaning |
|---|---|
| MONGO_URI | e.g. `mongodb://127.0.0.1:27017/gymshark` or an Atlas string |
| PORT | Optional, default 3000 |
| ADMIN_PASSWORD | Password for `/admin/login` |
| SESSION_SECRET | Any long random text |

## Routes
| Route | Purpose |
|---|---|
| GET `/` | Home: search (`q`), `category`, `sort`, `page` |
| GET `/products/:id` | Product details |
| GET `/admin/login` | Login form |
| POST `/admin/login` | Check password |
| POST `/admin/logout` | Destroy session |
| GET `/admin` | Redirect to product list |
| GET `/admin/products` | Product table |
| GET `/admin/products/new` | New product form |
| POST `/admin/products` | Create |
| GET `/admin/products/:id/edit` | Edit form |
| POST `/admin/products/:id` | Update |
| POST `/admin/products/:id/delete` | Delete |

## Files
Created: `app.js`, `config.js`, `db.js`, `seed.js`, `package.json`, `package-lock.json`, `.env.example`, `.gitignore`, `README.md`, `models/Product.js`, `routes/shop.js`, `routes/admin.js`, `middleware/requireAdmin.js`, `middleware/findProduct.js`, `views/index.ejs`, `views/product.ejs`, `views/message.ejs` (404/500), `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/admin/login.ejs`, `views/admin/list.ejs`, `views/admin/form.ejs`

Modified from Assignment 2: `public/css/style.css` (additions at the end). `index.html` became `views/index.ejs` (the two hard-coded carousels are now one database grid) and `product.html` became `views/product.ejs`. `css/`, `js/`, `images/`, `videos/` moved unchanged (except that CSS) into `public/`.

## AI tools used
Claude and ChatGPT.

## Status
All six tasks are implemented. Still to do by hand: browser check, Git commits, and the submission PDF with screenshots and code.
