# Backend Setup & Migration Guide

Panduan lengkap untuk setup backend dan memindahkan semua data dari dummy-data ke database.

## 📋 Daftar Perubahan

### Backend Models (7 file baru)
- ✅ `backend/model/userModel.js` - Model untuk user/login
- ✅ `backend/model/beritaModel.js` - Model untuk berita
- ✅ `backend/model/pegawaiModel.js` - Model untuk pegawai
- ✅ `backend/model/klienModel.js` - Model untuk klien
- ✅ `backend/model/jobModel.js` - Model untuk jobs/task
- ✅ `backend/model/activityLogModel.js` - Model untuk activity logs
- ✅ `backend/model/kodeTipeModel.js` - Model untuk kode tipe

### Backend Routes (7 file baru)
- ✅ `backend/route/userRoute.js` - Endpoints: GET, POST, PUT, DELETE users
- ✅ `backend/route/beritaRoute.js` - Endpoints: GET, POST, PUT, DELETE berita
- ✅ `backend/route/pegawaiRoute.js` - Endpoints: GET, POST, PUT, DELETE pegawai
- ✅ `backend/route/klienRoute.js` - Endpoints: GET, POST, PUT, DELETE klien
- ✅ `backend/route/jobRoute.js` - Endpoints: GET, POST, PUT, DELETE jobs
- ✅ `backend/route/activityLogRoute.js` - Endpoints: GET, POST, DELETE activity logs
- ✅ `backend/route/kodeTipeRoute.js` - Endpoints: GET, POST, PUT, DELETE kode tipe

### Database Seed Script
- ✅ `backend/seed.js` - Script untuk membuat tabel dan insert dummy data

### Updated Files
- ✅ `backend/server.js` - Updated dengan semua route baru
- ✅ `src/lib/api-service.ts` - Service baru untuk semua API calls

### Updated Frontend Pages
- ✅ `src/pages/dashboard/BeritaPage.tsx` - API calls
- ✅ `src/pages/dashboard/PegawaiPage.tsx` - API calls
- ✅ `src/pages/dashboard/KlienPage.tsx` - API calls
- ✅ `src/pages/dashboard/JobsPage.tsx` - API calls
- ✅ `src/pages/dashboard/ActivityLogPage.tsx` - API calls

---

## 🚀 Setup Instructions

### 1. **Database Setup**

#### Pastikan MySQL server running dan config di `.env` benar:

```bash
# backend/.env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=bapasoku
DB_PORT=3306
PORT=5000
```

### 2. **Run Seed Script**

Jalankan perintah di dalam folder `backend`:

```bash
# Install dependencies jika belum
npm install

# Run seed script untuk create tabel dan insert data
node seed.js
```

**Output yang diharapkan:**
```
Connected to MySQL database
Table created: users
Table created: berita
Table created: pegawai
Table created: klien
Table created: jobs
Table created: activity_logs
Table created: buku_surat
Table created: kode_tipe
Table created: surat_keluar
Table created: surat_masuk
✅ Data seeding dimulai. Silakan tunggu...
User inserted: Administrator
User inserted: Operator Landing
... (data insertion logs)
✅ Seeding completed!
```

### 3. **Start Backend Server**

Masih di folder `backend`:

```bash
npm start
# atau
node server.js
```

**Output yang diharapkan:**
```
Connected to MySQL database: bapasoku
Server running on http://localhost:5000
```

### 4. **Start Frontend Server**

Di root folder project:

```bash
npm run dev
# atau
bun dev
```

---

## 🔌 API Endpoints

### Users
```
GET    /api/users              - Get semua users
GET    /api/users/:id          - Get user by ID
POST   /api/users/login        - Login (body: username, password)
POST   /api/users              - Create user
PUT    /api/users/:id          - Update user
DELETE /api/users/:id          - Delete user
```

### Berita
```
GET    /api/berita             - Get semua berita
GET    /api/berita/:id         - Get berita by ID
POST   /api/berita             - Create berita
PUT    /api/berita/:id         - Update berita
DELETE /api/berita/:id         - Delete berita
```

### Pegawai
```
GET    /api/pegawai            - Get semua pegawai
GET    /api/pegawai/:id        - Get pegawai by ID
GET    /api/pegawai/kategori/:kategori - Get by kategori
POST   /api/pegawai            - Create pegawai
PUT    /api/pegawai/:id        - Update pegawai
DELETE /api/pegawai/:id        - Delete pegawai
```

### Klien
```
GET    /api/klien              - Get semua klien
GET    /api/klien/:id          - Get klien by ID
GET    /api/klien/type/:type   - Get by type (BKD/BKA)
POST   /api/klien              - Create klien
PUT    /api/klien/:id          - Update klien
DELETE /api/klien/:id          - Delete klien
```

### Jobs
```
GET    /api/jobs               - Get semua jobs
GET    /api/jobs/:id           - Get job by ID
GET    /api/jobs/assigned-to/:userId - Get jobs by user
GET    /api/jobs/status/:status - Get jobs by status
POST   /api/jobs               - Create job
PUT    /api/jobs/:id           - Update job
DELETE /api/jobs/:id           - Delete job
```

### Activity Logs
```
GET    /api/activity-logs      - Get semua activity logs
GET    /api/activity-logs/:id  - Get log by ID
GET    /api/activity-logs/user/:user - Get by user
GET    /api/activity-logs/module/:module - Get by module
POST   /api/activity-logs      - Create log
DELETE /api/activity-logs/:id  - Delete log
```

### Kode Tipe
```
GET    /api/tipe-surat          - Get semua tipe surat (alias /api/kode-tipe)
GET    /api/tipe-surat/:id      - Get by ID
GET    /api/tipe-surat/buku/:bukuId - Get by buku kode
POST   /api/tipe-surat          - Create tipe surat
PUT    /api/tipe-surat/:id      - Update tipe surat
DELETE /api/tipe-surat/:id      - Delete tipe surat

*Note: the endpoints also respond on `/api/kode-tipe` for backward compatibility.*
```

---

## 📝 Example Payloads

### Create Berita
```json
{
  "judul": "Judul Berita",
  "isi": "Isi berita yang panjang",
  "tanggal": "2026-02-26",
  "gambar": "filename.jpg",
  "createdBy": "Admin"
}
```

### Create Pegawai
```json
{
  "nama": "Nama Lengkap",
  "jabatan": "Jabatan",
  "kategori": "kepala|pejabat|pk|kepegawaian|bkd|bka"
}
```

### Create Klien
```json
{
  "nama": "Nama Klien",
  "type": "BKD|BKA",
  "perkara": "Jenis Perkara",
  "tanggalMasuk": "2026-02-26"
}
```

### Create Job
```json
{
  "title": "Judul Job",
  "description": "Deskripsi detail",
  "assignedTo": "user_id",
  "assignedBy": "user_id",
  "status": "pending|in_progress|completed",
  "priority": "low|medium|high",
  "dueDate": "2026-03-10"
}
```

---

## 🔐 Login Credentials

Data default hasil seeding:

| Username  | Password      | Role          |
|-----------|---------------|---------------|
| admin     | admin123      | admin         |
| operator  | operator123   | operator      |
| surat     | surat123      | petugas_surat |

---

## 🗄️ Database Schema

### Tabel yang dibuat:

#### users
- id (PRIMARY KEY, AUTO_INCREMENT)
- name (VARCHAR 255)
- username (VARCHAR 255, UNIQUE)
- password (VARCHAR 255)
- role (ENUM: admin, operator, petugas_surat)
- createdAt (TIMESTAMP)

#### berita
- id (PRIMARY KEY, AUTO_INCREMENT)
- judul (VARCHAR 255)
- isi (LONGTEXT)
- gambar (VARCHAR 255)
- tanggal (DATE)
- createdBy (VARCHAR 255)
- createdAt (TIMESTAMP)

#### pegawai
- id (PRIMARY KEY, AUTO_INCREMENT)
- nama (VARCHAR 255)
- jabatan (VARCHAR 255)
- kategori (VARCHAR 50)
- createdAt (TIMESTAMP)

#### klien
- id (PRIMARY KEY, AUTO_INCREMENT)
- nama (VARCHAR 255)
- type (ENUM: BKD, BKA)
- perkara (VARCHAR 255)
- tanggalMasuk (DATE)
- createdAt (TIMESTAMP)

#### jobs
- id (PRIMARY KEY, AUTO_INCREMENT)
- title (VARCHAR 255)
- description (LONGTEXT)
- assignedTo (INT)
- assignedBy (INT)
- status (ENUM: pending, in_progress, completed)
- priority (ENUM: low, medium, high)
- dueDate (DATE)
- completedAt (TIMESTAMP, NULL)
- createdAt (TIMESTAMP)

#### activity_logs
- id (PRIMARY KEY, AUTO_INCREMENT)
- user (VARCHAR 255)
- action (VARCHAR 50)
- module (VARCHAR 50)
- description (TEXT)
- createdAt (TIMESTAMP)

#### buku_surat
- id (PRIMARY KEY, AUTO_INCREMENT)
- nama (VARCHAR 255)
- kode (VARCHAR 10, UNIQUE)
- createdAt (TIMESTAMP)

#### kode_tipe
- id (PRIMARY KEY, AUTO_INCREMENT)
- bukuId (INT, FOREIGN KEY)
- kode (VARCHAR 20)
- nama (VARCHAR 255)
- createdAt (TIMESTAMP)

#### surat_keluar
- id (PRIMARY KEY, AUTO_INCREMENT)
- tanggal (DATE)
- nomorSurat (VARCHAR 100, UNIQUE)
- bukuId (INT, FOREIGN KEY)
- kodeTipe (VARCHAR 20)
- nomorUrut (VARCHAR 10)
- alamatTujuan (TEXT)
- perihal (TEXT)
- createdBy (VARCHAR 255)
- createdAt (TIMESTAMP)

#### surat_masuk
- id (PRIMARY KEY, AUTO_INCREMENT)
- tanggal (DATE)
- nomorSurat (VARCHAR 100, UNIQUE)
- suratDari (VARCHAR 255)
- perihal (TEXT)
- bukuId (INT, FOREIGN KEY)
- fileName (VARCHAR 255)
- filePath (VARCHAR 255)
- createdAt (TIMESTAMP)

---

## ✅ Checklist

- [ ] MySQL server running
- [ ] `.env` file sudah dikonfigurasi dengan benar
- [ ] Backend dependencies installed (`npm install` di folder backend)
- [ ] Seed script berhasil dijalankan (`node seed.js`)
- [ ] Backend server running di `http://localhost:5000`
- [ ] Frontend server running
- [ ] Bisa login dengan credentials default
- [ ] API endpoints accessible dari frontend

---

## 🐛 Troubleshooting

### Error: "ECONNREFUSED 127.0.0.1:3306"
- MySQL server tidak running
- Solusi: Start MySQL service

### Error: "Access denied for user 'root'@'localhost'"
- Database credentials di `.env` salah
- Solusi: Update `.env` dengan credentials yang benar

### Seed script gagal
- Pastikan database sudah dibuat: `CREATE DATABASE bapasoku;`
- Solusi: Buat database dulu, baru jalankan seed script

### Frontend bisa connect ke backend?
- Test endpoint: `http://localhost:5000/api/berita`
- Harus return array JSON (bisa kosong setelah seeding)

---

## 📞 Support

Jika ada masalah atau pertanyaan, check:
1. Database connection (MySQL running?)
2. `.env` configuration
3. Port availability (5000 untuk backend)
4. Network connectivity antara frontend & backend

---

**Created:** February 26, 2026
**Status:** ✅ Production Ready
