# BAPAS OKU Connect

Sistem Informasi Balai Pemasyarakatan (BAPAS) OKU — aplikasi web internal untuk pengelolaan data pegawai, klien, surat menyurat, job monitoring, dan informasi berita.

## Teknologi yang Digunakan

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn-ui
- **Backend**: Node.js + Express
- **Database**: MySQL (Sequelize ORM)
- **Auth**: JWT (Access Token) + HttpOnly Cookie (Refresh Token)

## Cara Menjalankan Secara Lokal

### Prasyarat

- Node.js & npm
- MySQL Server

### Langkah-langkah

```sh
# 1. Clone repository
git clone <URL_REPOSITORY>
cd instansi-connect

# 2. Install dependencies frontend
npm install

# 3. Install dependencies backend
cd backend
npm install

# 4. Buat file .env di folder backend
# Isi sesuai konfigurasi database dan JWT secret Anda

# 5. Jalankan backend (dari folder backend)
npm run dev

# 6. Jalankan frontend (dari folder root)
cd ..
npm run dev
```

Frontend akan berjalan di `http://localhost:8080`  
Backend akan berjalan di `http://localhost:5000`

## Fitur Utama

- 🔐 Autentikasi aman (JWT + Refresh Token via Cookie)
- 👤 Manajemen Pegawai & Klien
- 📰 Manajemen Berita
- 💼 Job Monitoring
- 📬 Surat Masuk & Surat Keluar (dengan upload PDF)
- 📚 Master Buku Surat & Kode Tipe
- 📊 Export data ke Excel (.xlsx)
- 📋 Activity Log
- 🔑 Ganti Password
