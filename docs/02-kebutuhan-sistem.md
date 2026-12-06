# 02 — Kebutuhan Sistem

## Kebutuhan Perangkat Lunak

| Komponen | Versi minimum | Catatan |
|---|---|---|
| Node.js | 18.x LTS | Dibangun dan diuji dengan Node 24 di mesin pengembang |
| npm | 9.x | Digunakan untuk `npm install`, `npm ci` di `frontend/` dan `backend/` |
| MySQL | 8.0 / MariaDB 10.4 | Kolom `ENUM`, `TIMESTAMP DEFAULT CURRENT_TIMESTAMP` |
| Git | 2.x | Untuk kloning repository |
| Browser modern | Chrome/Edge/Firefox terbaru | Aplikasi tidak diuji pada browser lama |

## Kebutuhan Perangkat Keras (pengembangan)

| Komponen | Saran |
|---|---|
| RAM | Minimal 4 GB (8 GB disarankan) |
| Penyimpanan | ~1.5 GB bebas (node_modules frontend + backend) |
| Jaringan | Tidak diperlukan setelah instalasi |

## Kebutuhan Server (produksi)

Belum ada konfigurasi produksi yang terverifikasi di repository. Untuk saran umum, lihat [`11-panduan-deployment.md`](11-panduan-deployment.md).

## Struktur Dua Proyek

Repository memiliki dua proyek Node yang terpisah: `frontend/` dan `backend/`. Masing-masing memiliki `package.json`, `package-lock.json`, `node_modules`, dan file `.env` sendiri, sehingga dapat dipasang dan dijalankan secara independen.

## Variabel Environment

### `backend/.env`

| Variabel | Wajib | Default | Keterangan |
|---|---|---|---|
| `DB_HOST` | Ya | — | Host MySQL |
| `DB_USER` | Ya | — | Pengguna MySQL |
| `DB_PASSWORD` | Ya | — | Password MySQL (boleh kosong untuk dev lokal) |
| `DB_NAME` | Ya | — | Nama basis data |
| `DB_PORT` | Ya | — | Port MySQL (biasanya 3306) |
| `PORT` | Tidak | `5000` | Port server Express |
| `ACCESS_TOKEN_SECRET` | **Disarankan kuat** | *fallback hardcoded di kode* | Secret JWT access token |
| `REFRESH_TOKEN_SECRET` | **Disarankan kuat** | *fallback hardcoded di kode* | Secret JWT refresh token |
| `NODE_ENV` | Tidak | *tidak diset* | `production` mengaktifkan cookie `Secure` + `SameSite=None` |

> **Penting:** jika `ACCESS_TOKEN_SECRET` / `REFRESH_TOKEN_SECRET` tidak diisi, backend memakai nilai default yang tertulis langsung di kode (`backend/middleware/authMiddleware.js` dan `backend/route/authRoute.js`). Ini temuan keamanan P0 — lihat [`LAPORAN-KEAMANAN.md`](LAPORAN-KEAMANAN.md).

### `frontend/.env` (opsional)

| Variabel | Keterangan |
|---|---|
| `VITE_API_URL` | Origin backend saat deployment (mis. `https://api.contoh.go.id`). Kosongkan saat development karena Vite mem-proxy `/api` dan `/uploads` ke `http://localhost:5000`. |

## Port yang Digunakan

| Port | Layanan |
|---|---|
| 8080 | Vite dev server (frontend) |
| 5000 | Express (backend) |
| 3306 | MySQL |

## Kebutuhan Konektivitas per Fitur

| Fitur | Butuh backend | Butuh database | Butuh login |
|---|---|---|---|
| Beranda dan halaman profil | Tidak (konten statis), berita/carousel butuh backend | — | Tidak |
| Berita publik | Ya | Ya | Tidak |
| Statistik pegawai | Ya | Ya | Tidak |
| Statistik klien di beranda | Ya | Ya | **Ya (admin)** |
| Buku tamu publik | Ya | Ya | Tidak |
| Registrasi klien publik | Ya | Ya | Tidak |
| Wajib lapor publik | Ya | Ya | Tidak |
| Seluruh dashboard | Ya | Ya | Ya |
