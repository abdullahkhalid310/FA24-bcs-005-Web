# Assignment 4 – Gymshark Store (Node.js + Express + MongoDB)

**Same reference site as Assignment 2** (Gymshark-inspired men's store), extended in Assignment 3 (cart, validation) and now connected to a real backend.

## Folders
```
assignment-4/
├── client/    the website (Assignment 3 + login.html, register.html), served by Express
└── server/    Express API, Mongoose models, JWT auth, seed.js  (see server/README.md)
```

## Quick start
```
cd server
npm install
cp .env.example .env        (then edit MONGO_URI and JWT_SECRET)
npm run seed
npm start                   -> open http://localhost:3000
```
Open the site through `http://localhost:3000` (not by double-clicking the HTML files), so `/api/...` calls reach the server.

## What changed from Assignment 3
- `products.json` is no longer fetched by the browser. Products come from `GET /api/products` (and `GET /api/products/:id` on the product page). The JSON file now lives in `server/` and is only used by `seed.js`.
- New `login.html` and `register.html`; the JWT is saved in `localStorage` (`js/auth.js`).
- Checkout validates the form (regex, as before), then sends `POST /api/orders` with `Authorization: Bearer <token>`. Not logged in -> the user is asked to log in.
- The server calculates the order total from database prices (the browser only sends product id, size and quantity).

## Checklist for the completion PDF (screenshots)
Use Thunder Client/Postman for the API ones and browser DevTools -> Network tab for the website ones. Show the **status code** and **response body** in each.
- [ ] Terminal: `npm run seed` ("Seeded 16 products") and `npm start` ("MongoDB connected")
- [ ] MongoDB Compass/Atlas: `products`, `users` (password is a hash) and `orders` collections
- [ ] GET `/api/products` -> 200
- [ ] GET `/api/products/1` -> 200, and GET `/api/products/999` -> 404
- [ ] POST `/api/auth/register` -> 201, same email again -> 400
- [ ] POST `/api/auth/login` -> 200 with token, wrong password -> 401
- [ ] POST `/api/orders` without token -> 401, with `Bearer <token>` -> 201
- [ ] Browser Network tab: home page `products` request (200), and the `orders` request showing the `Authorization` header
- [ ] Website screenshots: home, cart, login, register, checkout error, order success
- [ ] Terminal showing the request logger lines (e.g. `POST /api/orders -> 201`)
