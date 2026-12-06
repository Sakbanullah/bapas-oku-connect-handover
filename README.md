# BAPAS OKU Connect

Sistem informasi web untuk **Balai Pemasyarakatan (Bapas) Kelas II OKU Induk** (Ogan Komering Ulu, Sumatera Selatan). Aplikasi terdiri dari satu halaman publik (landing page) dan satu dashboard internal untuk pengelolaan data pegawai, klien pemasyarakatan, surat, buku tamu, dan berita.

Repository ini adalah **snapshot serah terima** setelah program magang berakhir. Snapshot ini bersifat *apa adanya*: berisi fitur yang sudah berjalan, keterbatasan yang diketahui, dan daftar pekerjaan yang belum selesai. Tidak ada perbaikan bug atau pengembangan fitur yang dilakukan saat pembuatan snapshot.

> **Baca dulu untuk developer berikutnya:** [`docs/14-backlog-serah-terima.md`](docs/14-backlog-serah-terima.md) dan [`docs/SERAH-TERIMA-PENGEMBANG.md`](docs/SERAH-TERIMA-PENGEMBANG.md).

## Kredit Pengembang

1. Sakbanullah Dwi Oktavian
2. Haikal Tirta Albanna

## Fitur Utama

**Halaman publik**
- Beranda dengan sambutan, layanan, berita, statistik pegawai, dan carousel survei SPAK/SPKP
- Halaman profil: sambutan, struktur organisasi, visi dan misi, tugas dan fungsi, sejarah singkat
- Daftar berita dan detail berita (dengan penghitung dilihat/dibagikan)
- Formulir buku tamu
- Formulir registrasi klien online (unggah foto)
- Formulir wajib lapor

**Dashboard internal**
- Autentikasi JWT (access token) + refresh token via cookie HttpOnly
- Role: `admin`, `operator`, `petugas_surat`
- Manajemen pegawai, klien, registrasi klien online (terima/tolak), wajib lapor, buku tamu, berita, carousel survei
- Surat masuk dan surat keluar (unggah berkas)
- Master buku surat dan kode tipe surat
- Ekspor data surat ke Excel (.xlsx)
- Activity log dan ganti password

## Teknologi

| Lapisan | Teknologi |
|---|---|
| Frontend | React 18, TypeScript, Vite 5, Tailwind CSS, komponen shadcn/ui (Radix UI) |
| Backend | Node.js, Express 4, mysql2, Multer, pdf-lib |
| Basis data | MySQL (MariaDB kompatibel) |
| Autentikasi | JWT access token 15 menit, refresh token 7 hari via HttpOnly cookie |
| Ekspor | ExcelJS |

## Struktur Repository

```
Landingpage-BAPAS/
├── README.md
├── index.html
├── package.json              # dependensi frontend + skrip build/dev/test
├── vite.config.ts            # proxy /api dan /uploads ke backend :5000
├── public/                   # aset statis (logo, gambar profil)
├── src/
│   ├── App.tsx               # seluruh definisi rute
│   ├── main.tsx              # entry point React
│   ├── components/
│   │   ├── landing/          # bagian halaman publik
│   │   ├── dashboard/        # layout, sidebar, komponen dashboard
│   │   └── ui/               # komponen shadcn/ui
│   ├── hooks/
│   ├── lib/
│   │   ├── api.ts            # instance axios + interceptor token
│   │   ├── auth-context.tsx  # provider autentikasi
│   │   └── rbac.ts           # peta akses role → modul
│   ├── pages/                # halaman publik
│   └── pages/dashboard/      # halaman dashboard
└── backend/
    ├── server.js             # bootstrap Express + pemasangan rute
    ├── db.js                 # koneksi mysql2
    ├── middleware/           # authMiddleware, rbac
    ├── model/                # query per tabel
    ├── route/                # endpoint per modul
    ├── utils/                # pembuat PDF registrasi klien
    ├── scripts/              # skrip migrasi manual
    └── sql/bapasoku.sql      # skema basis data (tanpa data)
```

## Prasyarat

- Node.js 18 atau lebih baru
- npm
- MySQL 8 / MariaDB 10.4 atau lebih baru

## Instalasi Singkat

```sh
# 1. Dependensi frontend (dari root repository)
npm install

# 2. Dependensi backend
cd backend
npm install
cd ..

# 3. Konfigurasi environment
cp backend/.env.example backend/.env    # lalu isi kredensial database
cp .env.example .env                    # opsional; hanya untuk URL API saat deployment

# 4. Impor skema database
mysql -u root -p < backend/sql/bapasoku.sql
```

## Menjalankan Aplikasi

```sh
# Terminal 1 – backend (port 5000)
cd backend
npm run dev

# Terminal 2 – frontend (port 8080, mem-proxy /api ke port 5000)
npm run dev
```

Buka <http://localhost:8080>. Login dashboard ada di `/portal-auth-bapas`.

> Akun awal tidak disertakan dalam repository. Buat pengguna awal melalui MySQL (`users`), password harus di-hash bcrypt. Lihat `docs/09-instalasi-dan-konfigurasi.md` untuk langkah lengkap.

## Dokumentasi

| File | Isi |
|---|---|
| [docs/01-gambaran-proyek.md](docs/01-gambaran-proyek.md) | Tujuan, ruang lingkup, latar belakang proyek |
| [docs/02-kebutuhan-sistem.md](docs/02-kebutuhan-sistem.md) | Prasyarat perangkat lunak dan perangkat keras |
| [docs/03-arsitektur-sistem.md](docs/03-arsitektur-sistem.md) | Arsitektur, alur data, diagram |
| [docs/04-dokumentasi-database.md](docs/04-dokumentasi-database.md) | Tabel, kolom, relasi, catatan skema |
| [docs/05-dokumentasi-backend.md](docs/05-dokumentasi-backend.md) | Struktur model, route, middleware |
| [docs/06-dokumentasi-frontend.md](docs/06-dokumentasi-frontend.md) | Rute, halaman, komponen, pola API |
| [docs/07-referensi-api.md](docs/07-referensi-api.md) | Daftar endpoint dan hak akses |
| [docs/08-autentikasi-dan-keamanan.md](docs/08-autentikasi-dan-keamanan.md) | Alur login, token, otorisasi, temuan keamanan |
| [docs/09-instalasi-dan-konfigurasi.md](docs/09-instalasi-dan-konfigurasi.md) | Instalasi, environment, seeding akun |
| [docs/10-panduan-pengujian.md](docs/10-panduan-pengujian.md) | Perintah uji yang tersedia dan hasilnya |
| [docs/11-panduan-deployment.md](docs/11-panduan-deployment.md) | Langkah dan syarat sebelum deployment |
| [docs/12-panduan-perawatan.md](docs/12-panduan-perawatan.md) | Perawatan rutin, backup, migrasi manual |
| [docs/13-panduan-pengguna.md](docs/13-panduan-pengguna.md) | Panduan pemakaian per role |
| [docs/14-backlog-serah-terima.md](docs/14-backlog-serah-terima.md) | Daftar pekerjaan P0–P3 untuk pengembang berikutnya |
| [docs/15-keterbatasan-yang-diketahui.md](docs/15-keterbatasan-yang-diketahui.md) | Batasan dan hal yang belum terverifikasi |
| [docs/LAPORAN-AUDIT.md](docs/LAPORAN-AUDIT.md) | Ringkasan hasil audit menyeluruh |
| [docs/LAPORAN-KEAMANAN.md](docs/LAPORAN-KEAMANAN.md) | Temuan keamanan lengkap |
| [docs/LAPORAN-BUG.md](docs/LAPORAN-BUG.md) | Bug terkonfirmasi dan dugaan bug |
| [docs/UTANG-TEKNIS.md](docs/UTANG-TEKNIS.md) | Utang teknis dan alasan |
| [docs/ANALISIS-CELAH-FITUR.md](docs/ANALISIS-CELAH-FITUR.md) | Fitur belum selesai dan rencana fitur |
| [docs/LAPORAN-PEMBERSIHAN.md](docs/LAPORAN-PEMBERSIHAN.md) | File yang dihapus/dipindahkan saat serah terima |
| [docs/SERAH-TERIMA-PENGEMBANG.md](docs/SERAH-TERIMA-PENGEMBANG.md) | Panduan memulai bagi pengembang berikutnya |

## Catatan Status

- Seluruh uji otomatis: hanya ada satu tes placeholder (`src/test/example.test.ts`). Belum ada uji backend.
- Aplikasi belum pernah di-deploy ke server produksi pada saat serah terima.
- Detail status lengkap dan risiko ada di `docs/15-keterbatasan-yang-diketahui.md`.
