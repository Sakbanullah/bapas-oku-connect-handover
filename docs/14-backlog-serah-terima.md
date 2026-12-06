# 14 — Backlog Serah Terima

Daftar pekerjaan untuk pengembang berikutnya. **Tidak satu pun dikerjakan pada snapshot ini.**

Format tiap item: Tujuan · Kondisi saat ini · Hasil yang diharapkan · File terkait · Ketergantungan · Kriteria penerimaan · Cara uji.

---

## P0 — Wajib sebelum produksi

### BL-01 — Rotasi dan wajibkan secret
- **Tujuan:** Hilangkan fallback secret dan kredensial lama.
- **Kondisi:** `authMiddleware.js` dan `authRoute.js` memakai `|| "<default>"`; secret lama pernah tercatat di riwayat repository.
- **Hasil:** Backend menolak start tanpa `ACCESS_TOKEN_SECRET`/`REFRESH_TOKEN_SECRET` valid; password DB diganti.
- **File:** `backend/middleware/authMiddleware.js`, `backend/route/authRoute.js`, `backend/db.js`, `backend/.env`
- **Ketergantungan:** Akses ke server DB produksi.
- **Kriteria:** Start tanpa env → proses keluar dengan pesan jelas; token yang ditandatangani dengan secret lama ditolak.
- **Uji:** `ACCESS_TOKEN_SECRET="" npm start` → gagal; login → token baru → request berhasil.

### BL-02 — Pastikan repository privat
- **Tujuan:** Source institusi tidak tersedia publik.
- **Kondisi:** Visibility repo perlu diverifikasi pemilik.
- **Kriteria:** GitHub Settings menampilkan Private; akses anonim 404.
- **Uji:** Buka URL di mode incognito.

### BL-03 — Batasi CORS
- **Tujuan:** Hanya origin frontend resmi yang diizinkan memanggil API dengan credentials.
- **Kondisi:** `cors({ origin: true, credentials: true })`.
- **File:** `backend/server.js`
- **Kriteria:** Origin lain mendapat error CORS walau membawa cookie.
- **Uji:** `curl -H "Origin: https://evil.example" -i` pada endpoint publik → header `Access-Control-Allow-Origin` bukan `https://evil.example`.

---

## P1 — Tinggi (keamanan, reliabilitas, fungsi)

### BL-04 — Pasang `requireRole` pada wajib lapor & buku tamu
- **File:** `backend/server.js`, `backend/middleware/rbac.js`
- **Kriteria:** Token operator/petugas_surat → 403 pada `GET/DELETE /api/wajib-lapor` dan `/api/buku-tamu`.
- **Uji:** Skenario T-15 di `10-panduan-pengujian.md`.

### BL-05 — Non-publikkan folder `uploads`
- **Tujuan:** Foto klien hanya untuk admin.
- **Pendekatan:** Hapus `express.static`, buat `GET /api/uploads/:name` dengan `authMiddleware` + `requireRole`, atau signed URL.
- **Kriteria:** Tanpa token → 401; admin → 200.
- **Uji:** Akses `/uploads/<nama>` tanpa login.

### BL-06 — Validasi unggahan
- **Tujuan:** Tolak file selain gambar/PDF; batasi ukuran semua endpoint.
- **File:** 8 route dengan multer.
- **Kriteria:** Unggahan `.exe` → 400; file > 10 MB → 413/400.
- **Ketergantungan:** Pilih batas ukuran dengan pemilik.

### BL-07 — Validasi input server
- **Tujuan:** Skema validasi untuk registrasi, buku tamu, berita, klien, pegawai, surat.
- **Kriteria:** Body kosong → 400 dengan daftar field yang kurang, bukan 500.
- **Uji:** `POST` body `{}` ke tiap endpoint tulis.

### BL-08 — Rate limit autentikasi
- **Tujuan:** Cegah brute force.
- **Kriteria:** > 5 login gagal per menit per IP → 429.
- **Ketergantungan:** Paket baru (mis. `express-rate-limit`) — butuh persetujuan menambah dependensi.

### BL-09 — Transaksi untuk registrasi & klien
- **Tujuan:** Konsistensi data saat gagal di tengah.
- **Pendekatan:** `ensureSchema()` harus stabil terlebih dahulu (BL-10).
- **Kriteria:** Kegagalan `DELETE` setelah `INSERT klien` me-rollback kedua operasi.

### BL-10 — Satukan skema database
- **Tujuan:** Satu sumber skema; hilangkan `ALTER` saat request.
- **Pendekatan:** Lengkapi `bapasoku.sql`, hapus `ensureSchema` mutasi, buat migrasi idempotent.
- **Kriteria:** DB dibuat dari `.sql` saja → aplikasi berjalan tanpa DDL runtime.
- **Uji:** Database kosong + `bapasoku.sql` → uji T-01 s/d T-15.

### BL-11 — Perbaiki bug terkonfirmasi
- **Rujukan:** `LAPORAN-BUG.md` B-01 (ENUM `LAINNYA`), B-02 (ALTER NOT NULL), B-03 (arsip), B-04 (field wajib).
- **Kriteria:** skenario dalam dokumen tersebut lulus.

### BL-12 — Tes minimal
- **Tujuan:** Tes backend (auth, RBAC, registrasi) dan tes frontend nyata.
- **Kriteria:** `npm test` di backend dan root berisi ≥ 10 tes bermakna; lint lulus (`npm run lint`).

---

## P2 — Sedang

### BL-13 — Pool koneksi MySQL
- **File:** `backend/db.js` — `mysql.createPool` + health check.

### BL-14 — Rotasi refresh token & denylist access token
- **File:** `backend/route/authRoute.js`, `backend/model/userModel.js`

### BL-15 — Endpoint `/api/auth/me` dan buang user dari `localStorage`
- **File:** `frontend/src/lib/auth-context.tsx`, `backend/route/authRoute.js`

### BL-16 — Statistik klien publik ringkas
- **File:** endpoint baru `/api/statistik`, `StatsSection.tsx`.

### BL-17 — Standarkan bentuk respons API
- **Pendekatan:** Semua error `{ error: { code, message } }`; dokumentasikan di `07-referensi-api.md`.

### BL-18 — Satu pola pemanggilan API di frontend
- **Pendekatan:** Ganti `fetch` mentah dengan `apiClient`.

### BL-19 — Header keamanan (`helmet`)
- **File:** `backend/server.js`.

### BL-20 — Pisahkan `KlienPage` menjadi komponen lebih kecil
- **File:** `frontend/src/pages/dashboard/KlienPage.tsx` (2.256 baris).

### BL-21 — Home `/dashboard` memakai modul `profile`
- **Catatan:** `ROUTE_MODULE["/dashboard"] = "profile"` — secara semantik salah, tetapi berdampak hanya bila `profile` dibatasi ke peran tertentu.

---

## P3 — Rendah

### BL-22 — Bersihkan komponen UI & dependensi tak terpakai
- **Rujukan:** `UTANG-TEKNIS.md` T-11/T-12.

### BL-23 — Ganti nama paket frontend `vite_react_shadcn_ts`
### BL-24 — Aksesibilitas label formulir (Pegawai/KodeTipe/Berita)
### BL-25 — Update dokumentasi API otomatis
### BL-26 — Fitur baru: lihat `ANALISIS-CELAH-FITUR.md` C (setelah P0/P1 selesai)

---

## Urutan Kerja yang Disarankan

```mermaid
flowchart LR
    A[BL-01 Rotasi secret] --> B[BL-02 Repo privat]
    B --> C[BL-03 CORS]
    C --> D[BL-04 Role wajib-lapor/buku-tamu]
    D --> E[BL-05, BL-06 Uploads]
    E --> F[BL-10 Skema DB]
    F --> G[BL-07, BL-09, BL-11]
    G --> H[BL-12 Tes]
    H --> I[P2 dan P3]
```
