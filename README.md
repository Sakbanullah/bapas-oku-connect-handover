# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID

# Instansi Connect

Instansi Connect is a small full‑stack landing + admin dashboard project built with Vite + React (TypeScript) and a simple Express + MySQL backend. The frontend contains a public landing page and an admin dashboard for managing berita, pegawai, klien, jobs, and surat records.

## Features

- Landing page with hero, services, team, and news sections
- Admin dashboard: Berita, Pegawai, Klien, Job monitoring, Surat Masuk/Keluar
- File upload for surat and media (served from `/uploads`)
- Simple authentication seed users for local development

## Prerequisites

- Node.js (16+ recommended)
- npm or bun
- MySQL (can use Laragon/PhpMyAdmin locally)

## Quick start (local)

1. Install dependencies (root + backend):

```bash
# root
npm install

# backend
cd backend
npm install
```

2. Prepare database

You can create the database using phpMyAdmin (Laragon) or MySQL CLI. Create a database named `bapasoku`.

phpMyAdmin:

1. Open http://localhost/phpmyadmin
2. Create database `bapasoku` (collation `utf8mb4_unicode_ci`)

3. Seed database

From the `backend` folder run:

```bash
node seed.js
```

This script will create tables and insert initial dummy data.

4. Start backend

```bash
cd backend
npm start
```

Backend runs on `http://localhost:5000` (API base: `/api`).

5. Start frontend

From project root:

```bash
npm run dev
```

Frontend runs on `http://localhost:5173` by default.

## Environment

The backend reads configuration from `backend/.env`:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=bapasoku
DB_PORT=3306
PORT=5000
```

Adjust as needed for your local MySQL setup.

## API Endpoints (summary)

Base URL: `http://localhost:5000/api`

- `GET /users` - list users
- `POST /users/login` - login
- `GET /berita` - list berita
- `POST /berita` - create berita
- `GET /pegawai` - list pegawai
- `POST /pegawai` - create pegawai
- `GET /klien` - list klien
- `POST /klien` - create klien
- `GET /jobs` - list jobs
- `POST /jobs` - create job
- `GET /activity-logs` - list logs
- `GET /kode-tipe` / `GET /tipe-surat` - list tipe surat (same endpoint, differ alias)
- `GET /surat-masuk` - list surat masuk
- `POST /surat-masuk` - upload surat masuk (multipart/form-data)

Refer to `backend/route` for full route implementations.

## Troubleshooting

- If `seed.js` fails with a MySQL connection error, ensure MySQL is running and `.env` credentials are correct.
- If port `5000` is already in use, stop the conflicting process or change `PORT` in `backend/.env`.
- If creating jobs from the frontend shows a success toast but no row appears, restart the backend and confirm the `jobs` endpoint receives a payload without `createdAt` (the DB will auto‑set timestamps).

## Default dev credentials (seeded)

- `admin` / `admin123` (role: admin)
- `operator` / `operator123` (role: operator)
- `surat` / `surat123` (role: petugas_surat)

## Project structure (important parts)

- `backend/` - Express server, models, routes, `seed.js`
- `src/` - React frontend (components, pages, lib)
- `src/lib/api-service.ts` - client API helper used by frontend pages

## Notes for contributors

- Keep backend models (in `backend/model`) simple and use parameterized queries (already implemented).
- Frontend pages in `src/pages/dashboard` were updated to call the API instead of using in‑memory dummy data.

## Contact / Next steps

If you want, I can:

- add Docker + docker-compose for local DB + server
- add migrations (e.g., using `knex` or `sequelize-cli`)
- secure authentication (JWT/session) and password hashing

---

Made on Feb 26, 2026 — updated to include local setup and API references.
