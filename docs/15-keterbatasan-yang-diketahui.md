# 15 — Keterbatasan yang Diketahui

Daftar hal yang belum selesai, belum diuji, atau sengaja dibiarkan pada serah terima. Semua item di sini **tidak diperbaiki** dalam snapshot ini.

## Status Aplikasi

| Aspek | Status |
|---|---|
| Berjalan lokal | Ya — build dan type check lulus |
| Berjalan dengan MySQL nyata | **Belum dapat diverifikasi** — DB tidak tersedia saat audit |
| Pernah di-deploy | **Belum** — berdasarkan snapshot repository |
| Diuji dengan data asli | **Belum dapat diverifikasi** |
| Uji otomatis | Hanya satu tes placeholder |
| Uji backend | Tidak ada |
| Lint bersih | **Tidak** — `npm run lint` gagal 62 error |

## Batasan Teknis

1. **Satu koneksi MySQL** (`backend/db.js`). Tidak ada pool; koneksi putus tidak dipulihkan otomatis.
2. **Skema berubah dari kode** lewat `ensureSchema()`. File `.sql` tidak lengkap; tabel `wajib_lapor`, `survey_carousel`, `wajib_lapor_history` tidak tercantum.
3. **Refresh token tidak dirotasi** dan access token tetap sah hingga 15 menit setelah logout.
4. **Secret JWT punya fallback hardcoded** di `authMiddleware.js` dan `authRoute.js`.
5. **CORS menerima origin apa pun** dengan `credentials: true`.
6. **Tanpa rate limit / helmet.**
7. **Otorisasi sebagian hanya di frontend** (`wajib-lapor`, `buku-tamu`, `survey-carousel`).
8. **Multer tanpa `fileFilter`** — tipe berkas unggahan tidak diperiksa.
9. **Folder `/uploads` publik**, tanpa autentikasi.
10. **Respons error tidak seragam** (`{message}` vs `{error}`).
11. **Tidak ada kontrol transaksi** pada banyak operasi tulis. Satu-satunya transaksi eksplisit ada di alur terima registrasi.
12. **Aplikasi memakai `localStorage` untuk objek user**, bukan token; token hanya di memori.

## Batasan Fungsional

1. Arsip `registrasi_klien_diterima` tidak diisi oleh alur terima.
2. Statistik klien di beranda menyembunyikan angka dari pengunjung (karena endpoint admin-only).
3. Tidak ada lupa password / reset password; hanya ganti password.
4. Tidak ada manajemen pengguna (tambah/hapus akun) di UI.
5. Tidak ada filter/pencarian lintas modul yang seragam.
6. Formulir publik tidak memberi umpan balik validasi yang konsisten.
7. Beberapa halaman dashboard tidak menampilkan indikator loading.
8. Modul survei tidak memvalidasi judul/jenis kosong.
9. Beberapa dependensi frontend (`recharts`, `vaul`, `cmdk`, `input-otp`, dll.) dan puluhan komponen `frontend/src/components/ui/*` tidak dipakai; tidak dihapus untuk menghindari risiko build.

## Hal yang Tidak Dapat Diverifikasi

| Informasi | Alasan |
|---|---|
| Status persetujuan instansi | Tidak ada dokumen atau catatan di repository |
| Tanggal pasti mulai/selesai magang | Hanya dari informasi di luar repository |
| URL/domain deployment | Tidak ada konfigurasi |
| Jumlah pengguna produksi | Tidak ada data |
| Riwayat perubahan sebelum commit pertama | Tidak tersedia |

## Menyusun Pertanyaan yang Tepat

Saat bertanya ke pihak instansi, fokus pada:

1. Apakah aplikasi sudah atau akan digunakan di lingkungan produksi?
2. Akun mana yang masih aktif? (untuk rotasi kredensial)
3. Modul mana yang paling diprioritaskan?
4. Apakah ada perubahan skema manual di database yang tidak ada di kode?
