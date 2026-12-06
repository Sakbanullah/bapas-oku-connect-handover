# Laporan Bug

Klasifikasi berbasis bukti kode. Tidak ada bug yang diperbaiki; semua dicatat untuk pengembang berikutnya.

- **Terkonfirmasi**: dapat dibuktikan langsung dari kode atau perilaku yang dapat diprogram ulang.
- **Dugaan**: tampak bermasalah tetapi butuh uji di lingkungan dengan database nyata.

---

## A. Bug Terkonfirmasi

### B-01 — `jenis_kelamin` klien: ENUM runtime menolak `LAINNYA`

| Field | Nilai |
|---|---|
| Kategori | Bug |
| Tingkat | Tinggi |
| Status | Terkonfirmasi (logika kode) |
| Lokasi | `backend/model/klienModel.js` (definisi kolom `jenis_kelamin ENUM('L','P')`), `backend/route/registrasiKlienRoute.js` (`JENIS_KELAMIN_TO_KLIEN`) |
| Bukti | Pemetaan berisi `"LAINNYA": "LAINNYA"`, tetapi kolom dibuat sebagai ENUM hanya `L`/`P`. Di `.sql`, kolom bertipe `varchar(30)`. |
| Penjelasan | Registrasi online dengan `jenis_kelamin = LAINNYA` lalu diterima → `INSERT` ke `klien` ditolak MySQL (Data truncated). |
| Dampak | Registrasi gagal diterima (500); data tertahan di tabel online. |
| Rekomendasi | Samakan ENUM (`L`,`P`,`LAINNYA`) atau kembalikan ke varchar; tambah constraint di satu tempat. |
| Prioritas | P1 |

### B-02 — Alur `ensureSchema()` menambah kolom NOT NULL saat tabel sudah berisi data

| Field | Nilai |
|---|---|
| Kategori | Bug |
| Tingkat | Tinggi |
| Status | Terkonfirmasi |
| Lokasi | `backend/model/registrasiKlienModel.js` (`REGISTRASI_EXTRA_COLUMNS`) |
| Bukti | 16 kolom tambahan dideklarasikan `NOT NULL`, dijalankan `ALTER TABLE` saat request pertama. |
| Penjelasan | Jika tabel `registrasi_klien_online` sudah berisi baris, MySQL menolak `ADD COLUMN ... NOT NULL` tanpa default → request pertama 500. |
| Dampak | Halaman/formulir registrasi gagal total pada database yang sudah dipakai. |
| Rekomendasi | Tambahkan `DEFAULT` sementara lalu `UPDATE`, atau pindahkan ke migrasi terpisah. |
| Prioritas | P1 |

### B-03 — Arsip `registrasi_klien_diterima` tidak pernah ditulis

| Field | Nilai |
|---|---|
| Kategori | Bug / fitur belum selesai |
| Tingkat | Sedang |
| Status | Terkonfirmasi |
| Lokasi | `backend/route/registrasiKlienRoute.js` handler `/terima` |
| Bukti | Handler melakukan `INSERT INTO klien`, lalu `DELETE FROM registrasi_klien_online`; tidak ada `INSERT INTO registrasi_klien_diterima`. |
| Penjelasan | Tabel arsip ada beserta kolomnya, tetapi data yang diterima langsung dihapus dari tabel online tanpa salinan arsip. |
| Dampak | Tidak ada jejak registrasi asli; audited data hilang. |
| Rekomendasi | Implementasikan arsip atau hapus tabel dengan dokumentasi. |
| Prioritas | P2 |

### B-04 — Field wajib formulir tidak lengkap dibanding kolom NOT NULL

| Field | Nilai |
|---|---|
| Kategori | Bug |
| Tingkat | Sedang |
| Status | Terkonfirmasi |
| Lokasi | `backend/route/registrasiKlienRoute.js` (`REQUIRED_FIELDS`), `backend/sql/bapasoku.sql` |
| Bukti | `REQUIRED_FIELDS` hanya 16 field; kolom lain seperti `email`, `tempat_lahir`, `kategori_klien`, `jenis_kelamin`, `agama`, `alamat_lengkap`, `nomor_hp` NOT NULL tanpa validasi. |
| Penjelasan | Formulir publik tanpa field tersebut akan menimbulkan error database, bukan pesan validasi. |
| Dampak | Pengguna melihat gagal generik; data tidak tersimpan. |
| Rekomendasi | Validasi lengkap di server; tampilkan pesan per field. |
| Prioritas | P1 |

### B-05 — Tanpa validasi pada POST buku tamu, berita, klien, pegawai, surat

| Field | Nilai |
|---|---|
| Kategori | Bug (input tak tervalidasi) |
| Tingkat | Sedang |
| Status | Terkonfirmasi |
| Lokasi | `backend/route/bukuTamuRoute.js:18`, `beritaRoute.js:125`, `klienRoute.js:129`, `pegawaiRoute.js:55`, `suratMasukRoute.js:51`, `suratKeluarRoute.js:75` |
| Bukti | Body langsung dipakai `SET ?` / `INSERT` tanpa cek field. |
| Penjelasan | Kolom NOT NULL tanpa nilai → 500. Nilai salah tipe → error DB. |
| Dampak | Error tidak informatif; kemungkinan data rusak. |
| Rekomendasi | Tambahkan skema validasi (mis. zod/joi) di tiap endpoint tulis. |
| Prioritas | P2 |

### B-06 — Statistik klien di beranda kosong untuk pengunjung

| Field | Nilai |
|---|---|
| Kategori | Bug (konsekuensi desain akses) |
| Tingkat | Rendah |
| Status | Terkonfirmasi |
| Lokasi | `frontend/src/components/landing/StatsSection.tsx`, `backend/server.js` (`/api/klien` + `requireRole("klien")`) |
| Bukti | `StatsSection` memanggil `/api/klien`; endpoint admin-only → 403 untuk tamu; kode menangani error dengan array kosong. |
| Penjelasan | Angka dewasa/anak tampil 0 untuk publik. |
| Dampak | Informasi beranda menyesatkan. |
| Rekomendasi | Buat endpoint ringkasan statistik publik tanpa data pribadi. |
| Prioritas | P2 |

---

## B. Dugaan Bug (perlu verifikasi dengan DB)

### B-07 — Nomor surat keluar mungkin duplikat saat bersamaan

| Field | Nilai |
|---|---|
| Kategori | Race condition |
| Tingkat | Sedang |
| Status | Dugaan |
| Lokasi | `backend/route/suratKeluarRoute.js` (`/next-number`, `POST /`) |
| Bukti | Nomor dihitung lewat `GET /next-number` terpisah; tidak ada UNIQUE pada `(buku_id, nomor_urut)`. |
| Dampak | Dua petugas menghasilkan nomor sama. |
| Rekomendasi | Hitung nomor di server dalam transaksi + UNIQUE constraint. |

### B-08 — Upload dengan `SET ?` dan kolom tak dikenal

| Field | Nilai |
|---|---|
| Kategori | Dugaan bug |
| Tingkat | Rendah |
| Status | Dugaan |
| Lokasi | `backend/route/registrasiKlienRoute.js:126`, `backend/route/bukuTamuRoute.js:76` |
| Bukti | `{...req.body}` diteruskan ke `SET ?`. |
| Penjelasan | Field tambahan dari klien menyebabkan error "unknown column", bukan filtering. |
| Dampak | 500 bagi pengguna "aneh". |
| Rekomendasi | Whitelist field sebelum insert. |

### B-09 — Timezone tanggal

| Field | Nilai |
|---|---|
| Kategori | Dugaan bug |
| Tingkat | Rendah |
| Status | Dugaan |
| Lokasi | `backend/db.js` (`timezone: "+07:00"`), `dateStrings: true` |
| Penjelasan | Tanggal dikembalikan string; komponen UI memotong `.slice(0,10)` dengan asumsi format ISO. Tahun/bulan bisa bergeser bila format berbeda. |
| Rekomendasi | Uji format tanggal dari DB nyata. |

### B-10 — `IconButton`/tombol tanpa label pada halaman data

| Field | Nilai |
|---|---|
| Kategori | Aksesibilitas |
| Tingkat | Rendah |
| Status | Dugaan |
| Lokasi | `PegawaiPage`, `KodeTipePage`, `BeritaPage` (3 label untuk 5–8 input) |
| Penjelasan | Input tanpa `<label>` terkait. |
| Rekomendasi | Tambah `id` + `htmlFor` atau `aria-label`. |
