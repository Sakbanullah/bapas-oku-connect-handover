# 05 — Dokumentasi Backend

Backend adalah server Express (JavaScript CommonJS, bukan TypeScript) di folder `backend/`.

## Struktur

```
backend/
├── server.js                  # bootstrap, middleware global, pemasangan router
├── db.js                      # koneksi mysql2
├── middleware/
│   ├── authMiddleware.js      # verifikasi JWT
│   └── rbac.js                # requireRole(module), MODULE_ACCESS
├── model/                     # query per tabel
├── route/                     # endpoint per modul
├── utils/klienRegistrationPdf.js
├── scripts/                   # migrasi manual
├── sql/bapasoku.sql           # skema (tanpa data)
└── migrate_passwords.js
```

## Bootstrap (`server.js`)

Urutan middleware:

1. `cors({ origin: true, credentials: true })`
2. `express.json()`
3. `cookieParser()`
4. `express.static("uploads")` → seluruh isi folder `uploads/` dapat diakses publik di `/uploads/<nama>`
5. Pemasangan router `/api/*`

Fungsi lokal `protectModification` hanya dipakai untuk `pegawai`, `berita`, dan `survey-carousel`: `PUT`/`DELETE` dan sebagian `POST` wajib login; `GET` publik. Untuk `berita`, `POST` dengan path mengandung `/like`, `/unlike`, `/share`, atau `/view` dikecualikan dari login.

Pemasangan lain memakai `authMiddleware` + `requireRole(...)` secara eksplisit. Struktur lengkap ada di [`07-referensi-api.md`](07-referensi-api.md).

## Koneksi Database (`db.js`)

```js
mysql.createConnection({ host, user, password, database, port, timezone: "+07:00", dateStrings: true })
```

- **Satu koneksi**, bukan pool. Beban banyak pengguna bersamaan dapat kehabisan koneksi atau menggantung.
- Jika koneksi gagal, server tetap berjalan dan hanya mencetak `Database connection failed`; request berikutnya akan gagal atau menggantung.
- `dateStrings: true` membuat tanggal dikembalikan sebagai string (mempengaruhi format respons API).

## Model

| Model | Tabel | Catatan |
|---|---|---|
| `userModel` | users | Cari user, simpan refresh token, ganti password |
| `pegawaiModel` | pegawai | CRUD, berkas foto + zip |
| `klienModel` | klien, wajib_lapor_history | `ensureSchema()`, mapping kolom whitelist |
| `registrasiKlienModel` | registrasi_klien_online | `ensureSchema()` yang menjalankan `ALTER` |
| `wajibLaporModel` | wajib_lapor | `ensureSchema()` membuat tabel |
| `bukuTamuModel` | buku_tamu | `CREATE TABLE IF NOT EXISTS` |
| `beritaModel` | berita | Menambah `view_count` |
| `surveyCarouselModel` | survey_carousel | `CREATE TABLE IF NOT EXISTS` |
| `SuratKeluar` | surat_keluar | Nomor urut surat, fallback camelCase |
| `suratMasukModel` | surat_masuk | Gaya callback Node (bukan async/await) |
| `bukuSuratModel`, `kodeTipeModel` | bukusurat, tipe_surat | Gaya callback |
| `activityLogModel` | activity_logs | Menulis ulang ENUM `module` |

Seluruh query memakai placeholder `?`; tidak ditemukan interpolasi nilai pengguna langsung ke string SQL. Beberapa `ALTER TABLE` membangun teks DDL dari daftar kolom yang **hardcoded** di kode.

## Middleware

### `authMiddleware.js`

Membaca header `Authorization: Bearer <token>`, memverifikasi dengan `ACCESS_TOKEN_SECRET`. Respons:
- 401 `{ message: "Akses ditolak. Token tidak ditemukan." }`
- 401 `{ message: "Token kedaluwarsa.", expired: true }`
- 401 `{ message: "Token tidak valid." }`

Fallback secret: `|| "bapas-secret-key-12345"`.

### `rbac.js`

```js
MODULE_ACCESS = { suratMasuk, suratKeluar, bukuSurat, kodeTipe, pegawai, klien,
  registrasiKlien, wajibLapor, bukuTamu, berita, surveyCarousel, activityLog,
  exports, profile }
requireRole(module) -> 403 { message: "Akses ditolak. Role tidak diizinkan." }
```

Harus dipasang setelah `authMiddleware`. Modul tak dikenal → 500.

## Unggah Berkas

Semua unggahan memakai Multer `dest: "uploads/"` dengan nama file acak (hex, tanpa ekstensi). **Tidak ada `fileFilter`** pada satu pun endpoint. Batas ukuran hanya diterapkan di:

| Endpoint | Batas |
|---|---|
| `POST /api/registrasi-klien` | 5 MB per foto |
| `POST /api/wajib-lapor` | (lihat `wajibLaporRoute.js`) |
| Endpoint lain | tanpa batas eksplisit |

Karena nama file tidak menyimpan ekstensi, tipe berkas tidak bisa diketahui dari nama; file disajikan dengan `Content-Type` default berdasarkan path (folder statis). Lihat `LAPORAN-KEAMANAN.md` K-06.

## Penanganan Error

- Sebagian besar route memakai `try/catch` async; `suratMasukRoute`, `bukuSuratRoute`, dan `suratMasukModel` memakai callback gaya Node.
- Bentuk respons **tidak seragam**: beberapa mengembalikan `{ message }`, lainnya `{ error }`.
- Beberapa 500 mengembalikan `err.message` mentah (mis. `klienRoute`, `pegawaiRoute`, `authRoute`), yang dapat membocorkan detail internal.

## Logging Aktivitas

`ActivityLog.create({ user, action, module, description })` dipanggil di sebagian route tulis. Nilai `action` contoh: `LOGIN`, `UPDATE`, `ACCEPT`. `module` menambah nilai ENUM baru bila belum ada.

## Eksekusi

| Perintah | Keterangan |
|---|---|
| `npm run dev` | `nodemon server.js` (auto-restart) |
| `npm start` | `node server.js` |
