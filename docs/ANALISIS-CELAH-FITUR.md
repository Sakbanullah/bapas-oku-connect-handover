# Analisis Celah Fitur

Pemisahan antara fitur yang **ada dan berjalan**, fitur yang **setengah jadi**, dan fitur yang **belum ada**.

## A. Fitur yang Berjalan (berdasarkan kode)

| Fitur | Endpoint/komponen kunci |
|---|---|
| Login / logout / refresh session | `/api/auth/*`, `auth-context.tsx` |
| Ganti password | `/api/auth/change-password`, `ProfilePage` |
| RBAC dashboard (admin/operator/petugas surat) | `frontend/src/lib/rbac.ts`, `backend/middleware/rbac.js` |
| CRUD pegawai (dengan foto + zip) | `/api/pegawai`, `PegawaiPage` |
| CRUD klien + riwayat wajib lapor | `/api/klien`, `KlienPage` |
| Registrasi klien online + terima/tolak | `/api/registrasi-klien`, `RegistrasiKlienPage` |
| Wajib lapor (form publik + daftar dashboard) | `/api/wajib-lapor` |
| Buku tamu (form publik + daftar dashboard) | `/api/buku-tamu` |
| Berita + like/share/view | `/api/berita`, `BeritaList`, `BeritaDetail` |
| Carousel survei di beranda | `/api/survey-carousel` |
| Surat masuk & surat keluar + unggah berkas | `/api/surat-masuk`, `/api/surat-keluar` |
| Master buku surat & kode tipe | `/api/bukusurat`, `/api/tipe-surat` |
| Export Excel surat | `/api/...`, `ExportPage` (ExcelJS) |
| Activity log | `/api/activity-logs`, `ActivityLogPage` |
| Halaman profil instansi | `frontend/src/pages/profile/*` |
| Dashboard ringkasan statistik | `DashboardHome` |

## B. Fitur Setengah Jalan

| Fitur | Kondisi |
|---|---|
| Arsip registrasi | Tabel & kolom ada, alur tidak menulis (B-03) |
| PDF registrasi klien | Berjalan di `GET /api/klien/:id/berkas-pendaftaran[/preview]` (`klienRoute.js:66,90`); belum dicoba dengan data nyata |
| Statistik klien publik | Data diambil dari endpoint admin-only (B-06) |
| Export per kelompok buku | Ada dua implementasi (`ExportPage` + `export-utils.ts`); `export-utils.ts` tidak dipakai |
| Carousel `TeamSection` | Komponen ada di `components/landing`, tidak dipakai di `Index.tsx` |

## C. Fitur yang Belum Ada

| ID | Fitur | Manfaat | Kompleksitas |
|---|---|---|---|
| F-01 | Manajemen pengguna (tambah/nonaktifkan akun) di UI | Admin tidak perlu akses DB | Sedang |
| F-02 | Reset / lupa password | Pengguna tidak terkunci | Sedang |
| F-03 | Pencarian & filter lintas modul | Data banyak | Sedang |
| F-04 | Endpoint `/api/auth/me` | Hilangkan `localStorage` user | Rendah |
| F-05 | Endpoint statistik ringkas publik | Statistik beranda benar | Rendah |
| F-06 | Laporan unduh PDF (klien, surat) | Dokumen resmi | Sedang |
| F-07 | Audit trail per record (siapa mengubah apa, kapan) | Akuntabilitas | Tinggi |
| F-08 | Notifikasi (mis. registrasi baru via email) | Respons cepat | Sedang |
| F-09 | Validasi formulir terstruktur (zod) | Pesan error baik | Sedang |
| F-10 | PWA / mode offline untuk input lapangan | Mobilitas | Tinggi |
| F-11 | Multi-tenant / multi-Bapas | Skalabilitas institusi | Tinggi |
| F-12 | Integrasi SDP (Sistem Database Pemasyarakatan) | Sinkron data nasional | Tinggi — butuh kewenangan institusi |

## D. Prioritas Saran untuk Pengembang Berikutnya

1. **Stabilkan & amankan** (P0/P1 di `14-backlog-serah-terima.md`). Jangan menambah fitur sebelum ini.
2. **F-04, F-05** — kecil, langsung memperbaiki kebingungan pengguna.
3. **F-09** + validasi server — mengurangi error 500.
4. **Tes** minimal untuk autentikasi, otorisasi, dan alur registrasi sebelum fitur baru.
5. Fitur besar (F-07, F-10, F-11, F-12) hanya setelah persetujuan institusi.
