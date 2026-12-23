# Server (Express + MongoDB)

**Needs:** Node.js 18+ and MongoDB running locally (default `mongodb://127.0.0.1:27017`) or a free MongoDB Atlas URI.

## Run
```
cd server
npm install
copy .env.example .env      (Mac/Linux: cp .env.example .env)   then edit .env
npm run seed                (loads products.json into MongoDB - once)
npm start
```
Open http://localhost:3000 - Express also serves the website from `../client`.

## Environment variables (.env)
| Name | Meaning |
|---|---|
| PORT | server port (default 3000) |
| MONGO_URI | MongoDB connection string, e.g. `mongodb://127.0.0.1:27017/gymshark` |
| JWT_SECRET | any long random text, used to sign login tokens |

## API
| Method & URL | Auth | Success | Errors |
|---|---|---|---|
| GET /api/products | no | 200 list | - |
| GET /api/products/:id | no | 200 product | 404 missing/invalid id |
| POST /api/auth/register `{name,email,password}` | no | 201 | 400 missing / duplicate email / short password |
| POST /api/auth/login `{email,password}` | no | 200 `{token,name}` | 400 missing, 401 wrong email or password |
| POST /api/orders `{customer:{name,email,phone,address}, items:[{productId,size,quantity}]}` | `Authorization: Bearer <token>` | 201 order | 400 bad data, 401 no/invalid token |
