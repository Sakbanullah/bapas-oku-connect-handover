# Laporan Audit Menyeluruh

Audit read-only atas kode di `Landingpage-BAPAS`, dilakukan sebelum snapshot serah terima dibuat.

## Metode

| Area | Metode |
|---|---|
| Struktur repository | Inspeksi folder, `git ls-files`, `git status` |
| Frontend | Pembacaan `frontend/src/**` (115 file), pencarian impor untuk mendeteksi kode mati |
| Backend | Pembacaan `backend/**` (server, 13 route, 13 model, middleware) |
| Database | `backend/sql/bapasoku.sql` + fungsi `ensureSchema()` di tiap model |
| Auth/RBAC | Pembacaan `authRoute`, `authMiddleware`, `rbac.js`, interceptor frontend |
| Pengujian | `tsc --noEmit`, `npm run build`, `npm test`, `npm run lint`, `node --check`, uji HTTP terhadap server berjalan (DB mati) |
| Riwayat Git | `git log`, penulis, file sensitif yang pernah tercatat |

## Cakupan Pengujian yang Dijalankan

| Perintah | Hasil |
|---|---|
| `npx tsc -p tsconfig.app.json --noEmit` | 0 error |
| `npm run build` | Sukses; peringatan chunk > 500 kB |
| `npm test` (vitest) | 1 tes placeholder lulus |
| `npm run lint` | 62 error, 17 peringatan |
| `node --check` server + rbac + 1 route | Lulus |
| `curl` ke server berjalan (DB mati) | Lihat tabel di bawah |

Hasil uji HTTP (MySQL tidak tersedia):

| Request | Status | Penafsiran |
|---|---|---|
| `GET /api/registrasi-klien` tanpa token | 401 | Otorisasi berjalan |
| `POST /api/registrasi-klien` (form kosong) | 500 | Diteruskan ke handler lalu gagal koneksi DB — menandakan rute publik memang terbuka |
| `GET /api/klien` tanpa token | 401 | Otorisasi berjalan |
| `GET /api/pegawai` tanpa token | 403 | `requireRole("pegawai")` aktif untuk GET |
| `GET /api/wajib-lapor` tanpa token | 401 | `authMiddleware` aktif |
| `GET /api/berita` | 500 | DB mati; rute publik |
| `DELETE /api/registrasi-klien/tolak/1` tanpa token | 401 | Wrapper registrasi berjalan |

## Ringkasan Temuan

| Kategori | Jumlah | Rujukan |
|---|---|---|
| Bug terkonfirmasi | 6 | `LAPORAN-BUG.md` A |
| Dugaan bug | 4 | `LAPORAN-BUG.md` B |
| Temuan keamanan | 13 | `LAPORAN-KEAMANAN.md` |
| Utang teknis | 17 | `UTANG-TEKNIS.md` |
| Fitur setengah jalan | 5 | `ANALISIS-CELAH-FITUR.md` B |
| Fitur belum ada | 12 | `ANALISIS-CELAH-FITUR.md` C |
| Celah pengujian | 3 | tidak ada tes backend; frontend hanya placeholder; alur manual belum diuji dengan DB |

## Temuan Utama

1. **Keamanan (P0):** secret JWT fallback di kode; kredensial pernah masuk riwayat repository.
2. **Keamanan (P1):** CORS terbuka, `/uploads` publik, unggahan tanpa validasi tipe, `wajib-lapor` & `buku-tamu` tanpa role, `activity-logs` dapat ditulis klien, tanpa rate limit.
3. **Database:** skema `.sql` tidak lengkap; beberapa tabel dibuat runtime; drift antar sumber.
4. **Bug:** ENUM `LAINNYA` vs `L/P`; `ALTER ... NOT NULL` pada tabel berisi; arsip registrasi tak ditulis.
5. **Kualitas:** lint gagal; tanpa tes backend; 34 komponen UI yatim; dua pola pemanggilan API; halaman monolit.

## Catatan Penting tentang Snapshot

Snapshot ini **menyertakan perubahan working tree yang belum pernah di-commit** ke repository asli, yaitu:
- `backend/middleware/rbac.js` dan `frontend/src/lib/rbac.ts` (baru)
- Penutupan endpoint `registrasi-klien` (wrapper auth + role) di `backend/server.js`
- `api.ts` (baseURL relatif, hapus monkey-patch `fetch`)
- penghapusan `dummy-data.ts`, dependensi `xlsx`, `bun.lockb`
- perbaikan kecil `DashboardLayout`, `DashboardSidebar`, `Login`, `StatsSection`, `KlienPage`, `RegistrasiKlienPage`, `ExportPage`, `export-utils.ts`, `BukuTamuPage`
- perubahan `backend/package.json` (tambah skrip `start`)

Akibatnya **snapshot berbeda dari commit `887f373`** yang tercatat sebagai HEAD repository asli. Temuan pada laporan ini mengacu pada kode di snapshot ini. Riwayat commit tidak diubah.

## Hal yang Tidak Dapat Diverifikasi

- Reproduksi `.sql` → aplikasi dengan data awal (dikarenakan baris `INSERT` sengaja dihapus).
- Perilaku form registrasi dengan 53 field ke MySQL nyata.
- Pengujian login dengan akun valid (tidak ada akun di snapshot).
- Status deployment dan persetujuan institusi.
