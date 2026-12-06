# Panduan Memulai bagi Pengembang Berikutnya

Selamat datang. Dokumen ini menjelaskan urutan langkah yang paling efisien untuk memahami lalu melanjutkan proyek, dengan batasan yang harus disadari sejak awal.

## 1. Pahami Dulu (sekitar 1 jam)

Baca berurutan:

1. `README.md`
2. [`01-gambaran-proyek.md`](01-gambaran-proyek.md)
3. [`03-arsitektur-sistem.md`](03-arsitektur-sistem.md)
4. [`08-autentikasi-dan-keamanan.md`](08-autentikasi-dan-keamanan.md)
5. [`LAPORAN-KEAMANAN.md`](LAPORAN-KEAMANAN.md)
6. [`14-backlog-serah-terima.md`](14-backlog-serah-terima.md)

## 2. Jalankan Aplikasi

Ikuti [`09-instalasi-dan-konfigurasi.md`](09-instalasi-dan-konfigurasi.md). Pastikan:

- `cd frontend && npm run build` lulus.
- Login berhasil dengan akun yang Anda buat sendiri.
- `curl http://localhost:5000/api/berita` mengembalikan array.

Jika DB tidak tersedia, dokumentasikan sebagai blocker — jangan menambal dengan data palsu.

## 3. Kenali Kontrak Utama

| Konsep | Lokasi |
|---|---|
| Peta rute frontend | `frontend/src/App.tsx` |
| Hak akses modul | `frontend/src/lib/rbac.ts` ↔ `backend/middleware/rbac.js` (harus sama) |
| Akses API | `frontend/src/lib/api.ts` (axios) — sebagian landing masih memakai `fetch` |
| Pemetaan endpoint | [`07-referensi-api.md`](07-referensi-api.md) |
| Skema DB | `backend/sql/bapasoku.sql` + `ensureSchema()` (lihat 04) |

## 4. Urutan Kerja yang Disarankan

Kerjakan sesuai prioritas backlog, **jangan menambah fitur** sebelum P0/P1 beres:

1. **Rotasi kredensial** (BL-01, BL-02). Ini menyangkut data institusi, bukan preferensi.
2. **Tutup akses yang salah** (BL-03, BL-04, BL-05, BL-06).
3. **Satukan skema DB** (BL-10) — fondasi untuk semua perbaikan data.
4. **Perbaiki bug terkonfirmasi** (BL-11).
5. **Tambahkan tes** (BL-12) sebelum menyentuh fitur besar.
6. Baru setelah itu lanjut ke P2/P3 dan `ANALISIS-CELAH-FITUR.md` C.

## 5. Aturan yang Diharapkan dari Pekerjaan Berikutnya

- Setiap perubahan akses API menyentuh **dua** file RBAC.
- Setiap kolom baru yang dipakai registrasi menyentuh **form frontend**, **validasi server**, dan **skema**.
- Jangan menambah `ensureSchema()` baru; buat migrasi.
- Jangan commit `.env`, `uploads/`, PDF, atau `dist/`.
- Jangan menaikkan dependensi massal tanpa build + uji manual.

## 6. Hal yang Sering Membingungkan

| Gejala | Penyebab yang mungkin |
|---|---|
| "Memeriksa sesi..." berlarut | Backend mati |
| Statistik klien 0 | Endpoint admin-only (B-06) |
| Error 500 saat POST | Validasi tidak lengkap (B-04, B-05) |
| Data registrasi tertahan | Bug ENUM/`ensureSchema` (B-01, B-02) |
| `npm run lint` gagal | Kondisi awal, bukan kesalahan Anda |
| Foto mati setelah build | `VITE_API_URL` kosong tanpa reverse proxy |

## 7. Batasan yang Sedang Anda Warisi

Lihat [`15-keterbatasan-yang-diketahui.md`](15-keterbatasan-yang-diketahui.md). Singkatnya: keamanan belum produksi, skema tidak tunggal, tanpa tes nyata, dan sebagian hak akses hanya di frontend.

## 8. Kriteria "Siap Produksi" (saran)

Sebuah rilis layak dipertimbangkan ketika:

- Seluruh P0 dan P1 backlog selesai dengan tes otomatis.
- Pemeriksaan keamanan ulang (`LAPORAN-KEAMANAN.md`) tidak menemukan Kritis/Tinggi baru.
- Database dapat dibangun ulang dari migrasi tanpa DDL runtime.
- Tim instansi telah menyetujui penggunaan dan data yang disimpan.

## Kredit

Proyek ini dikembangkan oleh:

1. **Sakbanullah Dwi Oktavian**
2. **Haikal Tirta Albanna**

Terima kasih telah melanjutkan pekerjaan ini — mohon jaga integritas data klien yang ada di dalamnya.
