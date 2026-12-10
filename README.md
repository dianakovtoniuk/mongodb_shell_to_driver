# MongoDB Shop

Full-stack demo shop: React frontend (`src/`) and Express + MongoDB backend (`backend/`), written in TypeScript. The backend runs with `tsx`; check types with `npm run typecheck`.

Features: product list with pagination-ready API, single product page, create / edit / delete products, user signup and login (bcrypt + JWT).

## Run locally

```bash
npm install
cp .env.example .env        # fill in your values
export MONGODB_URI="mongodb+srv://..."
npm run start:server        # API on http://localhost:3100
npm start                   # React dev server on http://localhost:3000
```

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `MONGODB_URI` | backend | MongoDB connection string |
| `JWT_SECRET` | backend | secret used to sign login tokens |
| `PORT` | backend | set automatically by most hosts, defaults to 3100 |
| `REACT_APP_API_URL` | frontend (build time) | URL of the deployed backend |

## Deploy

**1. Database** – MongoDB Atlas. In *Network Access* allow `0.0.0.0/0`.

**2. Backend (Render)** – New Web Service from this repo (or use `render.yaml`).
- Build command: `npm install`
- Start command: `npm run start:server`
- Env vars: `MONGODB_URI`, `JWT_SECRET`

**3. Frontend (Vercel)** – import the repo, preset *Create React App*.
- Env var: `REACT_APP_API_URL` = your Render URL (no trailing slash)

`vercel.json` makes client-side routes work on Vercel.
