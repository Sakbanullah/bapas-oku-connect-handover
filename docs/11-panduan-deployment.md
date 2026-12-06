# 11 — Panduan Deployment

> **Status:** aplikasi **belum pernah di-deploy** ke server produksi berdasarkan snapshot repository. Langkah di bawah adalah panduan umum yang diturunkan dari konfigurasi kode, **bukan catatan deployment yang sudah terbukti**. Semua langkah harus diuji di server percobaan terlebih dahulu.

## Syarat Wajib Sebelum Deployment

Selesaikan seluruh item **P0** di [`14-backlog-serah-terima.md`](14-backlog-serah-terima.md), minimal:

1. `ACCESS_TOKEN_SECRET` dan `REFRESH_TOKEN_SECRET` diisi nilai acak kuat.
2. Password database diganti dari nilai yang pernah tercatat di riwayat repository.
3. CORS dibatasi ke origin frontend resmi.
4. Repository dan berkas konfigurasi hanya dapat diakses tim yang berwenang.
5. Persetujuan institusi untuk penggunaan produksi diperoleh.

## Ringkasan Arsitektur Produksi

```mermaid
flowchart LR
    U[Pengguna] -->|HTTPS| N[Reverse proxy<br/>Nginx/Caddy]
    N -->|/api/* dan /uploads/*| E[Express :5000]
    N -->|/*| S[Folder dist/<br/>hasil npm run build]
    E --> D[(MySQL)]
    E --> F[Folder uploads/]
```

## 1. Build Frontend

```sh
# di folder frontend, dengan .env berisi VITE_API_URL bila API di domain terpisah
cd frontend
VITE_API_URL=https://api.domain-instansi.go.id npm run build
```

Hasil di `frontend/dist/`. Sajikan sebagai file statis.

**Pilihan A — API di domain yang sama** (`https://domain-instansi.go.id`)
Biarkan `VITE_API_URL` kosong; reverse proxy mengarahkan `/api` dan `/uploads` ke Express. Cookie refresh tetap berjalan.

**Pilihan B — API di subdomain berbeda** (`https://api.domain-instansi.go.id`)
Isi `VITE_API_URL`. Karena berbeda origin, cookie `SameSite=None; Secure` diperlukan → **wajib HTTPS** dan `NODE_ENV=production` di backend.

## 2. Backend

```sh
cd backend
npm install --omit=dev
NODE_ENV=production npm start
```

Gunakan process manager (PM2/systemd) agar proses hidup kembali setelah restart.

### Environment produksi

```env
NODE_ENV=production
PORT=5000
DB_HOST=...
DB_USER=...
DB_PASSWORD=<baru, bukan nilai lama>
DB_NAME=bapasoku
DB_PORT=3306
ACCESS_TOKEN_SECRET=<acak 48+ byte>
REFRESH_TOKEN_SECRET=<acak 48+ byte, berbeda dari access>
```

## 3. Database

- Impor `backend/sql/bapasoku.sql` (struktur).
- Pastikan tabel runtime (`wajib_lapor`, `survey_carousel`, `wajib_lapor_history`) tersedia — jalankan backend sekali agar `ensureSchema()` membuatnya, lalu verifikasi.
- Aktifkan backup harian.
- Membuat akun admin awal: lihat [`09-instalasi-dan-konfigurasi.md`](09-instalasi-dan-konfigurasi.md).

## 4. Reverse Proxy (contoh Nginx)

```nginx
server {
  listen 443 ssl http2;
  server_name domain-instansi.go.id;

  root /var/www/bapas/frontend/dist;
  index index.html;

  location / {
    try_files $uri /index.html;
  }

  location /api/ {
    proxy_pass http://127.0.0.1:5000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
  }

  location /uploads/ {
    proxy_pass http://127.0.0.1:5000;
  }

  client_max_body_size 20M;   # unggahan foto
}
```

> Contoh ini belum diuji di server. Sesuaikan dengan lingkungan instansi.

## 5. Folder `uploads/`

Backend menyimpan unggahan ke folder relatif `uploads/` (dest Multer) dan menyajikannya lewat `express.static("uploads")`. Saat deploy:

- Pastikan folder `uploads/` berada di direktori kerja proses backend dan dapat ditulis.
- Sertakan folder ini dalam backup rutin; isinya data pribadi klien.

## 6. Hal yang Perlu Diperhatikan

| Hal | Risiko |
|---|---|
| JWT secret tidak diisi | Fallback hardcoded dipakai; token bisa dipalsukan |
| `NODE_ENV` tidak di-set | Cookie tidak `Secure`; `SameSite=Lax` |
| HTTPS tidak dipakai dengan `SameSite=None` | Browser menolak cookie; refresh gagal |
| CORS `origin:true` | Origin mana pun dapat memanggil API dengan kredensial |
| Tanpa rate limit | Brute force login |
| `/uploads` publik | Foto klien bisa diakses bila nama file diketahui |

## 7. Pasca-Deployment

1. Akses `/portal-auth-bapas` dengan akun admin.
2. Uji seluruh alur T-01 s/d T-15 di [`10-panduan-pengujian.md`](10-panduan-pengujian.md).
3. Pantau log backend untuk error koneksi DB.
4. Siapkan prosedur pemulihan bila proses berhenti.
