# 07 — Referensi API

Base URL pengembangan: `http://localhost:5000`. Frontend memanggil via path relatif `/api/...` yang diproxy Vite.

Kolom **Akses** mengacu pada middleware yang terpasang di `backend/server.js` dan di dalam tiap router:

- `Publik` — tanpa token.
- `Login` — token JWT valid, peran apa pun.
- `<module>` — token valid **dan** peran termasuk `MODULE_ACCESS[module]` di `backend/middleware/rbac.js`.

## Autentikasi — `/api/auth`

| Method | Path | Akses | Keterangan |
|---|---|---|---|
| POST | `/login` | Publik | Body `{ username, password }`. Respons `{ accessToken, user }`; refresh token diset sebagai cookie `jwt` (HttpOnly). |
| POST | `/refresh` | Publik + cookie | Mengeluarkan access token baru (15 menit) dari cookie refresh. |
| POST | `/logout` | Publik + cookie | Menghapus refresh token dari DB dan cookie. |
| POST | `/change-password` | Login | Body `{ oldPassword, newPassword }`. |

## Pegawai — `/api/pegawai`

| Method | Path | Akses |
|---|---|---|
| GET | `/` | Login + `pegawai` (admin) |
| GET | `/:id` | Login + `pegawai` |
| GET | `/download/:id` | Login + `pegawai` |
| POST | `/` | Login + `pegawai` (multipart: `foto`, `zip`) |
| PUT | `/:id` | Login + `pegawai` |
| DELETE | `/:id` | Login + `pegawai` |

> Catatan: `GET /api/pegawai` dipakai beranda publik untuk statistik, tetapi `requireRole("pegawai")` membuatnya hanya untuk admin. Pengunjung mendapat 403 — lihat `LAPORAN-BUG.md` B-06.

## Klien — `/api/klien`

| Method | Path | Akses |
|---|---|---|
| GET | `/` | Login + `klien` (admin) |
| GET | `/:id` | Login + `klien` |
| GET | `/:id/berkas-pendaftaran` | Login + `klien` |
| GET | `/:id/berkas-pendaftaran/preview` | Login + `klien` |
| POST | `/` | Login + `klien` (multipart 5 foto) |
| PUT | `/:id` | Login + `klien` |
| DELETE | `/:id` | Login + `klien` |

## Registrasi Klien Online — `/api/registrasi-klien`

| Method | Path | Akses |
|---|---|---|
| POST | `/` | **Publik** (formulir landing; multipart 5 foto, batas 5 MB/foto) |
| GET | `/` | Login + `registrasiKlien` |
| GET | `/:id` | Login + `registrasiKlien` |
| POST | `/terima` | Login + `registrasiKlien`; body `{ id }` |
| DELETE | `/tolak/:id` | Login + `registrasiKlien` |

## Wajib Lapor — `/api/wajib-lapor`

| Method | Path | Akses |
|---|---|---|
| POST | `/` | Publik (multipart `foto`) |
| GET | `/` | **Login (peran apa pun)** |
| DELETE | `/:id` | **Login (peran apa pun)** |

> Tidak ada `requireRole` di router; lihat `LAPORAN-KEAMANAN.md` K-04.

## Buku Tamu — `/api/buku-tamu`

| Method | Path | Akses |
|---|---|---|
| POST | `/` | Publik |
| GET | `/` | Login (peran apa pun) |
| DELETE | `/:id` | Login (peran apa pun) |

## Berita — `/api/berita`

| Method | Path | Akses |
|---|---|---|
| GET | `/` | Publik |
| GET | `/:id` | Publik |
| POST | `/:id/like`, `/:id/unlike`, `/:id/share`, `/:id/view` | Publik |
| POST | `/` | Login (admin/operator) — multipart `gambar` |
| PUT | `/:id` | Login (admin/operator) |
| DELETE | `/:id` | Login (admin/operator) |

## Survey Carousel — `/api/survey-carousel`

| Method | Path | Akses |
|---|---|---|
| GET | `/`, `/:id` | Publik |
| POST | `/` | Login (peran apa pun) |
| PUT | `/:id` | Login (peran apa pun) |
| DELETE | `/:id` | Login (peran apa pun) |

## Surat Masuk — `/api/surat-masuk`

| Method | Path | Akses |
|---|---|---|
| GET / POST / PUT / DELETE | `/`, `/:id` | Login + `suratMasuk` |
| POST / PUT / DELETE | `/json`, `/json/:id` | Login + `suratMasuk` |
| GET | `/download/:id` | Login + `suratMasuk` |

## Surat Keluar — `/api/surat-keluar`

| Method | Path | Akses |
|---|---|---|
| GET / POST / PUT / DELETE | `/`, `/:id` | Login + `suratKeluar` |
| GET | `/next-number` | Login + `suratKeluar` |
| GET | `/download/:id` | Login + `suratKeluar` |

## Master Buku Surat — `/api/bukusurat`

Semua endpoint: Login + `bukuSurat`.

## Kode Tipe Surat — `/api/tipe-surat`

Semua endpoint: Login + `kodeTipe`.

## Activity Log — `/api/activity-logs`

| Method | Path | Akses |
|---|---|---|
| GET | `/` | Login + `activityLog` |
| POST | `/` | Login + `activityLog` |

> Body `action`, `module`, `description` divalidasi; field pengguna tidak dipaksa sama dengan token. Lihat `LAPORAN-KEAMANAN.md` K-05.

## Berkas Statis

| Path | Akses |
|---|---|
| `/uploads/<nama>` | Publik (folder statis, tanpa autentikasi) |

## Bentuk Respons

Tidak seragam. Contoh:

- Sukses: objek/array data, atau `{ message }`.
- Error 400/401/403/404: `{ message }` di sebagian route, `{ error }` di route lain.
- Error 500: `{ error: err.message }` (beberapa route mengembalikan pesan mentah).

Lihat `LAPORAN-AUDIT.md` untuk daftar ketidakkonsistenan.
