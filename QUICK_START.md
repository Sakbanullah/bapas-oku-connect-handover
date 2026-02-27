# 🚀 Quick Start Guide - Backend Migration

Semua data sudah dipindahkan ke backend! Berikut cara menjalankannya:

## ⚡ 5 Menit Setup

### Step 1: Setup Database (1 min)
```bash
# Buat database (jika belum ada)
# MySQL CLI atau GUI tool:
CREATE DATABASE bapasoku;
```

### Step 2: Configure Backend (1 min)
Pastikan file `backend/.env` sudah benar:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=<password_anda>
DB_NAME=bapasoku
DB_PORT=3306
PORT=5000
```

### Step 3: Seed Database (1 min)
```bash
cd backend
npm install  # jika belum
node seed.js
```

**✅ Output yang diharapkan:** 
```
✅ Data seeding dimulai. Silakan tunggu...
... (insert logs)
✅ Seeding completed!
```

### Step 4: Start Backend (1 min)
```bash
# Masih di folder backend
npm start
# atau: node server.js
```

**✅ Output yang diharapkan:**
```
Connected to MySQL database: bapasoku
Server running on http://localhost:5000
```

### Step 5: Start Frontend (1 min)
```bash
# Di root folder
npm run dev
# atau: bun dev
```

---

## 🔐 Login Credentials

| Username | Password    | Role          |
|----------|-------------|---------------|
| admin    | admin123    | admin         |
| operator | operator123 | operator      |
| surat    | surat123    | petugas_surat |

---

## ✨ Apa yang Berubah?

### ✅ Di Backend:
- 7 Models baru (user, berita, pegawai, klien, job, activity log, kode tipe)
- 7 Routes/Endpoints baru
- Database dengan 10 tabel
- Seed script untuk dummy data

### ✅ Di Frontend:
- New API service: `src/lib/api-service.ts`
- 5 Pages updated with API calls:
  - BeritaPage
  - PegawaiPage
  - KlienPage
  - JobsPage
  - ActivityLogPage
- Loading states ditambahkan
- Error handling ditambahkan

---

## 📡 API Base URL

```
http://localhost:5000/api
```

**Routes yang tersedia:**
- `/users`
- `/berita`
- `/pegawai`
- `/klien`
- `/jobs`
- `/activity-logs`
- `/kode-tipe`
- `/surat-masuk`
- `/bukusurat`
- `/surat-keluar`

---

## 🧪 Test API

Buka browser atau gunakan Postman:

```
GET http://localhost:5000/api/berita
GET http://localhost:5000/api/pegawai
GET http://localhost:5000/api/klien
```

Harus return JSON array data.

---

## ⚠️ Common Issues

| Problem | Solution |
|---------|----------|
| Port 5000 sudah terpakai | Ganti PORT di `.env` |
| MySQL connection error | Check credentials di `.env` |
| Seed script error | Create database dulu: `CREATE DATABASE bapasoku;` |
| Frontend can't reach backend | CORS sudah di-enable, check network |

---

## 📂 File Structure

```
backend/
  ├── model/              # 7 Models baru ✨
  ├── route/              # 7 Routes baru ✨
  ├── seed.js             # Database init script ✨
  ├── server.js           # Updated with routes ✨
  └── .env                # Config

src/
  ├── lib/
  │   └── api-service.ts  # API client baru ✨
  └── pages/dashboard/
      ├── BeritaPage.tsx        # Updated ✨
      ├── PegawaiPage.tsx       # Updated ✨
      ├── KlienPage.tsx         # Updated ✨
      ├── JobsPage.tsx          # Updated ✨
      └── ActivityLogPage.tsx   # Updated ✨
```

---

## 📚 Full Documentation

Untuk detail lengkap, baca `BACKEND_SETUP.md`

---

**Status:** ✅ Ready to Go! 🎉
