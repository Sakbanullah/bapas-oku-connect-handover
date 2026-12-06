# Laporan Keamanan

Hasil audit keamanan berbasis pembacaan kode dan uji request non-destruktif. Tidak ada eksploit yang dijalankan terhadap data nyata. Nilai secret **tidak ditampilkan** di dokumen ini.

Tingkat: **Kritis / Tinggi / Sedang / Rendah / Informasional**.

---

## K-01 — Secret JWT punya fallback hardcoded

| Field | Isi |
|---|---|
| Tingkat | **Kritis** |
| Status | Terkonfirmasi |
| Lokasi | `backend/middleware/authMiddleware.js` baris verifikasi token; `backend/route/authRoute.js` (`ACCESS_SECRET`, `REFRESH_SECRET`) |
| Bukti | `jwt.verify(token, process.env.ACCESS_TOKEN_SECRET || "<nilai default>")`; login juga memakai fallback serupa. |
| Penjelasan | Bila env tidak diisi, secret yang sama untuk semua instalasi; siapa pun yang membaca kode dapat menandatangani token sendiri. |
| Dampak | Pemalsuan token → akses penuh sebagai `admin`. |
| Rekomendasi | Hapus fallback; tolak startup bila secret tidak ada atau terlalu pendek. Rotasi segera. |
| Prioritas | **P0** |

## K-02 — Kredensial pernah masuk riwayat repository

| Field | Isi |
|---|---|
| Tingkat | **Kritis** |
| Status | Terkonfirmasi (riwayat) |
| Lokasi | Riwayat commit repository asli: `backend/.env`, `backend/sql/bapasoku.sql` (baris `INSERT` berisi hash password dan refresh token), `backend/uploads/` |
| Bukti | File pernah tercatat di Git sebelum snapshot ini. Isi `.env` sekarang dipindah ke folder cadangan lokal. |
| Penjelasan | Siapa pun yang pernah mengkloning repository lama memiliki salinan. |
| Dampak | Kompromi password DB, secret JWT, dan data klien. |
| Rekomendasi | Rotasi semua kredensial (DB password, kedua secret JWT, akun admin). Evaluasi `git filter-repo` bila repository pernah dibagikan di luar tim. |
| Prioritas | **P0** |

## K-03 — CORS terbuka dengan credentials

| Field | Isi |
|---|---|
| Tingkat | **Tinggi** |
| Status | Terkonfirmasi |
| Lokasi | `backend/server.js` (`cors({ origin: true, credentials: true })`) |
| Penjelasan | Semua origin dicerminkan; browser mengirim cookie refresh dari situs penyerang. |
| Dampak | CSRF berbasis JSON/multipart dan pencurian sesi jika penyerang punya pengguna yang login. |
| Rekomendasi | Daftar origin eksplisit dari env. |
| Prioritas | P1 |

## K-04 — Endpoint wajib lapor & buku tamu tanpa pembatasan peran

| Field | Isi |
|---|---|
| Tingkat | **Tinggi** |
| Status | Terkonfirmasi |
| Lokasi | `backend/route/wajibLaporRoute.js` (`GET /`, `DELETE /:id`), `backend/route/bukuTamuRoute.js` (`GET /`, `DELETE /:id`) |
| Bukti | Hanya `authMiddleware`, tanpa `requireRole`. Di `server.js`, kedua router dipasang tanpa `requireRole`. |
| Penjelasan | Semua akun login (operator/petugas surat) dapat membaca seluruh data pribadi wajib lapor dan menghapusnya. |
| Dampak | Kebocoran data pribadi; penghapusan data. |
| Rekomendasi | Pasang `requireRole("wajibLapor")` / `requireRole("bukuTamu")`. |
| Prioritas | **P1** |

## K-05 — Klien dapat menulis activity log palsu

| Field | Isi |
|---|---|
| Tingkat | Sedang |
| Status | Terkonfirmasi |
| Lokasi | `backend/route/activityLogRoute.js` (`POST /`) |
| Penjelasan | Endpoint menerima `action`, `module`, `description` dari body, bukan dari identitas token. |
| Dampak | Jejak audit dapat dipalsukan. |
| Rekomendasi | Ambil `user` dari `req.user`, batasi `action`/`module` ke daftar nilai; pertimbangkan hanya route server menulis log. |
| Prioritas | P1 |

## K-06 — Unggahan tanpa validasi tipe dan lintas-berkas

| Field | Isi |
|---|---|
| Tingkat | **Tinggi** |
| Status | Terkonfirmasi |
| Lokasi | `backend/route/beritaRoute.js`, `klienRoute.js`, `pegawaiRoute.js`, `registrasiKlienRoute.js`, `wajibLaporRoute.js`, `surveiCarouselRoute.js`, `suratMasukRoute.js`, `suratKeluarRoute.js` |
| Bukti | `multer({ dest: "uploads/" })` tanpa `fileFilter`; nama file acak tanpa ekstensi. |
| Penjelasan | File apa pun (HTML, SVG, executable) diterima. Disajikan dari `/uploads` statis; browser dapat menampilkan konten berbahaya bila tipe ditebak. |
| Dampak | XSS tersimpan (melalui SVG/HTML), unggahan besar tanpa batas pada endpoint tertentu. |
| Rekomendasi | Whitelist MIME `image/jpeg/png/webp/pdf`; batasi ukuran; simpan ekstensi; sajikan dengan `Content-Disposition`/`X-Content-Type-Options`. |
| Prioritas | **P1** |

## K-07 — Folder `/uploads` publik

| Field | Isi |
|---|---|
| Tingkat | **Tinggi** |
| Status | Terkonfirmasi |
| Lokasi | `backend/server.js` (`app.use("/uploads", express.static("uploads"))`) |
| Penjelasan | Foto tampak depan/kanan/kiri klien dan berkas surat dapat diunduh tanpa login bila nama file diketahui atau ditebak. |
| Dampak | Kebocoran data pribadi. |
| Rekomendasi | Sajikan melalui route berautentikasi + cek peran; atau signed URL berbatas waktu. |
| Prioritas | **P1** |

## K-08 — Tidak ada rate limit / proteksi brute force

| Field | Isi |
|---|---|
| Tingkat | Sedang |
| Status | Terkonfirmasi |
| Lokasi | seluruh aplikasi |
| Penjelasan | Tidak ada `express-rate-limit`, lockout, captcha. |
| Dampak | Tebakan password tanpa hambatan. |
| Rekomendasi | Rate limit pada `/api/auth/*`, penundaan bertingkat, log percobaan gagal. |
| Prioritas | P1 |

## K-09 — Tanpa header keamanan

| Field | Isi |
|---|---|
| Tingkat | Sedang |
| Status | Terkonfirmasi |
| Lokasi | `backend/server.js` |
| Penjelasan | Tidak ada `helmet`: `X-Content-Type-Options`, `X-Frame-Options`, HSTS/CSP. |
| Dampak | Clickjacking, MIME sniffing. |
| Rekomendasi | Pasang `helmet()` dengan CSP disesuaikan. |
| Prioritas | P2 |

## K-10 — Refresh token tidak dirotasi & access token tidak dapat dicabut

| Field | Isi |
|---|---|
| Tingkat | Sedang |
| Status | Terkonfirmasi |
| Lokasi | `backend/route/authRoute.js` (`/refresh`, `/logout`) |
| Penjelasan | `/refresh` mengeluarkan access token baru dari refresh token yang sama. Logout tidak mencabut access token yang sudah terbit (15 menit). |
| Dampak | Token yang dicuri tetap sah hingga masa berlaku habis. |
| Rekomendasi | Rotasi refresh token; token id/denylist untuk akses. |
| Prioritas | P2 |

## K-11 — `err.message` mentah pada 500

| Field | Isi |
|---|---|
| Tingkat | Rendah–Sedang |
| Status | Terkonfirmasi |
| Lokasi | `klienRoute.js`, `pegawaiRoute.js`, `authRoute.js`, `registrasiKlienRoute.js` |
| Penjelasan | Detail SQL/driver dapat terkirim ke klien. |
| Dampak | Membantu penyerang memahami skema. |
| Rekomendasi | Log internal, kembalikan pesan umum. |
| Prioritas | P2 |

## K-12 — `localStorage` menyimpan objek user

| Field | Isi |
|---|---|
| Tingkat | Rendah |
| Status | Terkonfirmasi |
| Lokasi | `frontend/src/lib/auth-context.tsx` (`bapas_user`) |
| Penjelasan | Objek user (nama, username, role) tersimpan non-HttpOnly; role dibaca dari situ untuk UI. Otorisasi server tetap berdasarkan token. |
| Dampak | Manipulasi UI saja; tidak memberi akses API. |
| Rekomendasi | Ambil profil dari `/api/auth/me` (belum ada) alih-alih localStorage. |
| Prioritas | P3 |

## K-13 — Logika `protectModification` berbasis substring

| Field | Isi |
|---|---|
| Tingkat | Rendah |
| Status | Terkonfirmasi |
| Lokasi | `backend/server.js` (`req.path.includes("/like")` dll.) |
| Penjelasan | Pengecualian POST publik memakai pencocokan substring path. |
| Dampak | Kesalahan klasifikasi bila nama path berubah. |
| Rekomendasi | Ganti dengan daftar rute eksplisit. |
| Prioritas | P3 |

---

## Ringkasan

| Tingkat | Jumlah |
|---|---|
| Kritis | 2 |
| Tinggi | 5 |
| Sedang | 4 |
| Rendah | 2 |

**Tindakan segera sebelum penggunaan produksi:** K-01, K-02 (rotasi), K-03, K-04, K-06, K-07.
