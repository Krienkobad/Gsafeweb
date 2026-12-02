# GSafe

The project is split into independent `backend/` and `frontend/` workspaces. The Express backend provides the API and, in production, serves the built frontend. The React frontend runs on Vite during development and proxies `/api` requests to the backend.

## Install

Run once from the project root:

```bash
npm install
```

## Development

Run these commands in two separate terminals from the project root:

```bash
npm run dev:backend
```

```bash
npm run dev:frontend
```

The frontend is at `http://localhost:5173`; its `/api` requests are proxied to the backend at `http://localhost:3001`. To override the backend port, set `PORT` in `backend/.env` and set `API_PROXY_TARGET` for the frontend to the matching backend URL.

## Production

Build the frontend and start the backend:

```bash
npm run build
npm start
```

The backend serves the frontend build and API at `http://localhost:3001`.

## News API

The read-only news API uses MySQL. Open `http://localhost:3001/api-docs` to try its endpoints in Swagger UI.

Configure database credentials in `backend/.env` using `backend/.env.example` as a template. Do not commit `.env`. The SQL schema and seed data are in `backend/database/news.sql`.

Endpoints:

- `GET /api/v1/news?page=1&limit=9&q=...&category=pccc`
- `GET /api/v1/news/categories`
- `GET /api/v1/news/featured?limit=3`
- `GET /api/v1/news/:slug`
- `GET /api/v1/news/:slug/related`

List responses include `data` and `pagination`; the other endpoints return `data`.

Backend routes, controllers, and database access are under `backend/src/`. Frontend React pages and components are under `frontend/client/`; static assets are in `frontend/public/`.

## Checks

```bash
npm run check-links:internal
npm run check-links
```
