# Setup Guide

## Prerequisites

- Node.js 24 LTS
- MongoDB Atlas cluster
- Git

## Step 1 — Install dependencies

From project root:
```
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

## Step 2 — Configure MongoDB Atlas

1. Create a cluster at https://cloud.mongodb.com
2. Create a database user and note the connection string
3. Add your IP to the Atlas network access list

## Step 3 — Create environment files

Copy examples and fill in your values:

```
copy server/.env.example server/.env
copy client/.env.example client/.env
```

`server/.env`:
```
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb+srv://olcp_app_user:<PASSWORD>@<CLUSTER_HOST>/online_learning_platform?retryWrites=true&w=majority
JWT_SECRET=<generate a secure random string>
JWT_EXPIRES_IN=7d
COOKIE_NAME=olcp_token
```

`client/.env`:
```
VITE_API_URL=http://localhost:5000/api
```

Never commit `.env` files.

## Step 4 — Seed the database

```
npm run seed
```

Demo accounts (development only):
- Learner: learner@demo.com / Learn123!
- Instructor: instructor@demo.com / Teach123!

## Step 5 — Start the servers

Combined (one terminal):
```
npm run dev
```

Backend only:
```
npm run dev:server
```

Frontend only:
```
npm run dev:client
```

## URLs

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Health: http://localhost:5000/api/dashboard/health

## Step 6 — Run tests

```
npm run test
```

## Step 7 — Production build

```
npm run build
```

Output: `client/dist/`

## Manual Configuration Required

| Configuration | File | Line | What to enter |
| MongoDB URI | server/.env | 4 | Personal Atlas connection string |
| JWT secret | server/.env | 5 | Secure generated secret |
| Client URL | server/.env | 3 | Frontend URL (http://localhost:5173) |
| Frontend API URL | client/.env | 1 | Backend API base URL (http://localhost:5000/api) |

No code files require manual editing.
