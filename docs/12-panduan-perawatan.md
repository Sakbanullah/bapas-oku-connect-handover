# 12 — Panduan Perawatan

Panduan rutin dan prosedur yang perlu dilakukan pengembang berikutnya.

## Rutinitas

| Frekuensi | Kegiatan |
|---|---|
| Harian | Backup database dan folder `uploads/` |
| Mingguan | Periksa log backend; pastikan tidak ada error berulang |
| Bulanan | Tinjau `activity_logs` untuk akses tidak wajar |
| Per rilis | Jalankan `npx tsc --noEmit`, `npm run build`, uji manual T-01 s/d T-15 |

## Struktur Data yang Mudah Rusak

1. **ENUM.** Beberapa kolom memakai ENUM (`users.role`, `klien.type`, `klien.agama`, `klien.jenis_laporan`, `buku_tamu.program`, `activity_logs.module`, dll). Menambah nilai baru butuh `ALTER TABLE`.
2. **`activity_logs.module`** ditulis ulang otomatis oleh `activityLogModel.js` setiap ada modul baru. Jangan mengubah logikanya tanpa memahami dampaknya.
3. **Skema runtime.** Beberapa model menjalankan `ALTER TABLE`/`CREATE TABLE` saat request pertama. Mengubah `<X>_TABLE_COLUMNS` di `klienModel.js` atau `REGISTRASI_EXTRA_COLUMNS` di `registrasiKlienModel.js` mengubah database secara otomatis.
4. **`tipe_surat`** punya FK `ON DELETE CASCADE` ke `bukusurat`. Menghapus buku surat menghapus semua tipenya.

## Alur Registrasi Klien

- Formulir publik 53 field, validasi **16 field wajib** (`REQUIRED_FIELDS` di `registrasiKlienRoute.js`). Field wajib lain dari skema bisa menyebabkan 500 secara langsung. Lihat `LAPORAN-BUG.md` B-04.
- Saat diterima, seluruh data registrasi dipindahkan ke tabel `klien` (mapping di `registrasiKlienRoute.js` sekitar baris 217–293). Field baru harus ditambahkan di **tiga tempat**: form frontend, `REQUIRED_FIELDS`/mapping backend, dan skema.
- Arsip `registrasi_klien_diterima` tidak ditulis oleh alur terima saat ini.

## Menambah Modul Baru

1. Tabel → buat di `backend/sql/bapasoku.sql` (jangan tambah `ensureSchema` baru).
2. Model → `backend/model/<nama>Model.js`.
3. Route → `backend/route/<nama>Route.js`.
4. Pasang di `backend/server.js` dengan `authMiddleware` + `requireRole("<modul>")`.
5. Tambahkan modul ke `MODULE_ACCESS` di **`backend/middleware/rbac.js` dan `frontend/src/lib/rbac.ts`** (keduanya harus sama).
6. Tambahkan rute di `frontend/src/App.tsx` dan `ROUTE_MODULE` di `frontend/src/lib/rbac.ts`.
7. Tambah menu di `frontend/src/components/dashboard/DashboardSidebar.tsx` dengan `module: "<modul>"`.
8. Dokumentasikan di `docs/07-referensi-api.md`.

## Berkas & Folder yang Tidak Boleh Di-commit

| Path | Alasan |
|---|---|
| `backend/.env` | Secret DB/JWT |
| `backend/uploads/` | Foto klien, berkas surat (data pribadi) |
| `*.pdf` (semua folder) | Arsip berkas (aturan `.gitignore`) |
| `dist/`, `node_modules/` | Artefak build |

`.gitignore` sudah memuat aturan ini. Bila perlu melacak dokumen PDF contoh, letakkan di folder `docs/` dengan nama dan dokumen itu memang bersifat publik (mis. contoh formulir kosong), atau ubah pola `*.pdf` secara sadar.

## Backup

```sh
# database
mysqldump -u root -p bapasoku > backup_$(date +%F).sql
# unggahan
tar -czf uploads_$(date +%F).tar.gz backend/uploads
```

Simpan di luar server. Isi backup mengandung data pribadi.

## Rotasi Kredensial

Karena secret pernah berada di riwayat repository lama, lakukan:

1. `ACCESS_TOKEN_SECRET` → nilai acak baru, restart backend (semua sesi berakhir).
2. `REFRESH_TOKEN_SECRET` → nilai acak baru, restart.
3. Password MySQL → ganti, perbarui `backend/.env`.
4. Hapus nilai lama dari history jika repository pernah dibagikan publik (lihat `LAPORAN-PEMBERSIHAN.md`).

## Membersihkan Riwayat Git (Opsional, Risiko Tinggi)

Jika ingin menghapus `backend/uploads`, `backend/.env`, dan PDF dari riwayat **repo asli**:

```sh
git filter-repo --path backend/uploads --path backend/.env --path-glob '*.pdf' --invert-paths
```

Tindakan ini **menulis ulang history** dan mengubah semua hash commit. Wajib dilakukan dengan persetujuan pemilik repository, lalu setiap klon lama harus di-fetch ulang. Jangan dijalankan tanpa rencana pemulihan.

## Dependensi

- Versi terkunci di `frontend/package-lock.json` dan `backend/package-lock.json` (dua proyek terpisah). Jangan menaikkan versi secara massal tanpa uji ulang.
- Jalankan `npm install` di folder yang benar: `frontend/` untuk UI, `backend/` untuk API. File `node_modules` tidak dibagi.
- Beberapa dependensi frontend tidak terpakai (lihat `UTANG-TEKNIS.md`). Menghapusnya dapat memutus komponen `frontend/src/components/ui/` yang saat ini tidak dipakai tetapi berpotensi dipakai lagi.
