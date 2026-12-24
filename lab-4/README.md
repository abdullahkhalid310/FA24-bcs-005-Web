# Lab 4: Your First API Endpoint

An Express server with one route, `GET /api/products`, and a plain HTML page that fetches and lists the products.

## Run
Requires Node.js.

    npm install
    npm start

- Page: http://localhost:3000
- JSON: http://localhost:3000/api/products

## Files
- `server.js`: Express server and hardcoded product array
- `public/index.html`: page that fetches the endpoint and renders the list
- `package.json`: dependencies and start script

## API
`GET /api/products` returns `200 OK` with a JSON array. Each item has `id`, `name`, `category`, `price` (PKR) and `inStock`.
