# 09 — Instalasi dan Konfigurasi

Langkah lengkap untuk menjalankan aplikasi dari nol di komputer lokal.

## 1. Prasyarat

- Node.js 18+ dan npm
- MySQL 8 / MariaDB 10.4+
- Git (opsional)

## 2. Kloning / Ambil Repository

```sh
git clone https://github.com/Sakbanullah/BAPAS-OKU-Connect.git
cd bapas-oku-connect-handover
```

## 3. Pasang Dependensi

```sh
# frontend (mandiri)
cd frontend
npm install
cd ..

# backend (mandiri)
cd backend
npm install
cd ..
```

## 4. Konfigurasi Environment

### Backend

```sh
cp backend/.env.example backend/.env
```

Isi `backend/.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=bapasoku
DB_PORT=3306
PORT=5000
ACCESS_TOKEN_SECRET=ganti-dengan-string-acak-panjang
REFRESH_TOKEN_SECRET=ganti-dengan-string-acak-panjang-lain
```

> Jangan memakai nilai bawaan contoh. Untuk membuat secret acak:
> `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

### Frontend (opsional)

```sh
cp frontend/.env.example frontend/.env
```

Isi `VITE_API_URL` hanya jika backend tidak berada di origin yang sama. Saat development, biarkan kosong.

## 5. Siapkan Database

```sh
mysql -u root -p -e "CREATE DATABASE bapasoku CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
mysql -u root -p bapasoku < backend/sql/bapasoku.sql
```

> File `.sql` pada snapshot ini hanya berisi struktur tabel. Beberapa tabel tambahan dibuat otomatis saat backend pertama kali diakses (lihat [`04-dokumentasi-database.md`](04-dokumentasi-database.md)).

## 6. Buat Akun Admin Pertama

Repository tidak menyertakan akun atau hash password. Buat manual:

```sh
cd backend
node -e "require('bcrypt').hash('PasswordKuat123', 10).then(h => console.log(h))"
```

Lalu:

```sql
INSERT INTO users (nama, username, password, role)
VALUES ('Administrator', 'admin', '<HASH_DARI_PERINTAH_DI_ATAS>', 'admin');
```

Alternatif: jalankan `node backend/migrate_passwords.js` setelah membuat baris dengan password teks biasa — skrip itu akan meng-hash ulang.

## 7. Jalankan

```sh
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

| Layanan | URL |
|---|---|
| Frontend | http://localhost:8080 |
| Login dashboard | http://localhost:8080/portal-auth-bapas |
| Backend | http://localhost:5000 |

## 8. Periksa

```sh
curl -i http://localhost:5000/api/berita
# Harus 200 dan mengembalikan array
```

Jika 500, periksa log terminal backend: koneksi MySQL gagal atau skema belum lengkap.

## Konfigurasi Lain

| File | Fungsi |
|---|---|
| `frontend/vite.config.ts` | Port dev 8080, proxy `/api` & `/uploads` ke 5000, alias `@` → `./src` |
| `frontend/vitest.config.ts` | Lingkungan jsdom untuk tes |
| `frontend/tailwind.config.ts` | Tema dan warna |
| `tsconfig*.json` | Konfigurasi TypeScript |
| `backend/package.json` | Skrip `dev`, `start` |

## Pemecahan Masalah

| Gejala | Kemungkinan penyebab |
|---|---|
| Tampilan "Memeriksa sesi..." berhenti lama | Backend mati; refresh request tidak dapat terhubung |
| Login gagal "Server tidak terhubung" | Backend tidak berjalan di port 5000 |
| Tabel tidak ditemukan (ER_NO_SUCH_TABLE) | Impor `.sql` belum dilakukan untuk tabel yang dibuat runtime |
| Error "Data too long" / enum | Nilai ENUM tidak cocok (lihat `LAPORAN-BUG.md` B-01) |
| Foto tidak tampil | `VITE_API_URL` kosong pada build produksi tanpa reverse proxy |
