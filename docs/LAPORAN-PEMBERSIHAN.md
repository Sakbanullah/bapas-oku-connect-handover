# Laporan Pembersihan

Catatan file yang **dipindahkan**, **ditambahkan**, dan **dibuang** saat menyiapkan snapshot serah terima. Prinsip: konservatif — hanya yang terbukti tidak diperlukan source.

## 1. File yang Dipindahkan Keluar dari Repository

Semua dipindah ke folder cadangan lokal di luar repository (`Landingpage-BAPAS-backup-lokal/`, tidak di-push). Tidak ada yang dihapus permanen.

| Path asal | Alasan | Perlakuan |
|---|---|---|
| `backend/.env` | Secret DB + JWT | Dipindah; penggantinya `backend/.env.example` |
| `backend/format penerimaan klien.pdf` | Berkas contoh, bukan source | Dipindah |
| `backend/uploads/` | Foto klien & berkas surat (data pribadi) | Sudah 0 file di disk; isi lama **hanya** ada di riwayat commit `887f373` |
| `dist/` | Artefak build | Dipindah; dibuat ulang oleh `npm run build` |
| `public/img/one-piece-character-5120x2880-15328.jpeg` (4.1 MB) | Tidak direferensikan di `src/` maupun `index.html` | Dipindah |
| `public/placeholder.svg` (3 KB) | Tidak direferensikan | Dipindah |

## 2. File yang Diubah Isinya

| File | Perubahan |
|---|---|
| `backend/sql/bapasoku.sql` | **Seluruh baris `INSERT INTO` dihapus** (40 pernyataan). Isi lama memuat hash password, refresh token, dan data pribadi. Struktur (`CREATE TABLE`, index, FK) dipertahankan utuh. Salinan asli di folder cadangan. |
| `README.md` | Ditulis ulang (versi lama menyebut Sequelize ORM dan fitur "Job Monitoring" yang tidak ada di kode). |

## 3. File yang Ditambahkan

- `docs/` — 15 dokumen teknis + 7 laporan audit (daftar di `README.md`).
- `.env.example` (root) dan `backend/.env.example`.

## 4. File yang Dipertahankan Meskipun Tampak Tidak Terpakai

Keputusan **tidak menghapus** (dokumentasi untuk pengembang berikutnya):

| Item | Bukti temuan | Alasan tetap dipertahankan |
|---|---|---|
| `src/components/ui/*` — 34 file | Tidak diimpor kode aplikasi | Komponen template shadcn; menghapusnya menuntut penghapusan dependensi yang terikat |
| `src/components/NavLink.tsx` | Tidak diimpor | Sangat kecil; mungkin dipakai untuk navigasi aktif |
| `src/components/landing/TeamSection.tsx` | Tidak dipakai `Index.tsx` | Bagian landing utuh; berpotensi dipakai lagi |
| `src/hooks/use-mobile.tsx` | Tidak diimpor langsung | Terikat pola komponen UI |
| `src/lib/export-utils.ts` | Tidak diimpor | Implementasi export alternatif (ExcelJS) |
| `recharts`, `vaul`, `cmdk`, `input-otp`, `next-themes`, `react-day-picker`, `react-resizable-panels`, `embla-carousel-react`, sebagian `@radix-ui/*`, `framer-motion` | Hanya dipakai file UI yatim / satu halaman | Menghapus tanpa membersihkan komponen akan memecah build |
| `public/favicon.ico`, `public/robots.txt` | Tidak direferensikan dari `src/` | Aset standar web; `index.html` memakai `/img/logo kementrian.png` sebagai favicon |
| `backend/migrate_passwords.js`, `backend/scripts/*` | Skrip manual | Dokumentasi migrasi; berguna untuk DB lama |

## 5. Artefak Generator

| Temuan | Status |
|---|---|
| Riwayat commit oleh `Lovable <noreply@lovable.dev>` (commit template awal) | Riwayat **tidak ditulis ulang** sesuai keputusan |
| 3 commit oleh `gpt-engineer-app[bot]` | Riwayat tidak ditulis ulang |
| Konfigurasi `lovable-tagger` | Sudah dihapus sebelum snapshot (commit `3c42f39`) |
| Folder `.lovable/` | Tidak ada di tree snapshot |
| Branding/preview script di `index.html` | Tidak ditemukan |
| Nama paket `vite_react_shadcn_ts` | Dipertahankan (mengubahnya memicu churn tanpa manfaat), dicatat di `UTANG-TEKNIS.md` |

## 6. Data Beberapa `backend/uploads/`

Nama file unik, tanpa metadata deskriptif (mis. `00d63dc0…`, `OT-0001.pdf`). Kategorinya dari nama berkas PDF: `OT-*.pdf` (3), `PB-0003.pdf`, `UM-0005.pdf`, sisanya berkas foto tanpa ekstensi. Isinya **tidak** disalin ke snapshot.

## 7. Riwayat Git

Repository asli **tidak ditulis ulang**. Risiko:

- `backend/uploads` (222 berkas), `backend/.env`, dan PDF masih dapat diambil dari commit lama.
- Untuk membersihkannya secara permanen diperlukan `git filter-repo` (lihat `12-panduan-perawatan.md`), yang menulis ulang seluruh hash commit. Belum dijalankan.

## 8. Ringkasan

| Kategori | Jumlah |
|---|---|
| Dipindah ke cadangan | 6 path (termasuk `dist/` dan 222 nama berkas uploads yang sudah tidak ada di disk) |
| Disunting isinya | 2 file |
| Ditambahkan | 24 file dokumentasi/template |
| Dihapus permanen | 0 |
