# 10 — Panduan Pengujian

Dokumen ini mencatat perintah pengujian yang **dijalankan saat audit** beserta hasilnya. Pengujian bersifat non-destruktif; tidak ada data atau kode yang diubah.

## Ringkasan Hasil

| Pemeriksaan | Perintah | Hasil | Tanggal |
|---|---|---|---|
| Type check frontend | `cd frontend && npx tsc -p tsconfig.app.json --noEmit` | **Lulus** (0 error) | saat serah terima |
| Build produksi | `cd frontend && npm run build` | **Lulus**, ada peringatan ukuran chunk > 500 kB | saat serah terima |
| Unit test frontend | `cd frontend && npm test` (vitest) | **Lulus 1/1** — tetapi tesnya hanya `expect(true).toBe(true)` | saat serah terima |
| Lint frontend | `cd frontend && npm run lint` | **Gagal**: 62 error, 17 peringatan (mayoritas `@typescript-eslint/no-explicit-any` dan `no-require-imports`) | saat serah terima |
| Syntax backend | `cd backend && node --check server.js` (+ `middleware/rbac.js`, `route/klienRoute.js`) | Lulus | saat serah terima |
| Tes backend | — | **Tidak ada** suite tes backend | — |
| Uji integrasi dengan DB | tidak dijalankan | Database MySQL tidak tersedia di lingkungan audit; status **Belum dapat diverifikasi** | — |

> Catatan jujur: klaim "build lulus" hanya berarti proses kompilasi sukses; tidak berarti setiap halaman telah diuji manual di browser dengan backend aktif.

## Menjalankan Sendiri

```sh
# ===== frontend =====
cd frontend
npx tsc -p tsconfig.app.json --noEmit
npm run build
npm test
npm run lint
cd ..

# ===== backend =====
cd backend
node --check server.js
```

## Keterbatasan Suite Tes

`frontend/src/test/example.test.ts`:

```ts
import { expect, test } from "vitest";
test("example", () => { expect(true).toBe(true); });
```

Tidak ada tes untuk:

- Komponen React (tidak ada `@testing-library/react` yang dipakai).
- Route API.
- Model database.
- Alur autentikasi/otorisasi.
- Validasi formulir.

## Daftar Pengujian Manual yang Disarankan

Pengembang berikutnya sebaiknya menguji ulang alur-alur ini sebelum deployment:

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| T-01 | Login admin valid / invalid | Masuk ke `/dashboard` / pesan "Username atau password salah" |
| T-02 | Refresh halaman setelah login | Sesuai alias tetap login, tidak logout |
| T-03 | Logout lalu akses `/dashboard` | Dialihkan ke `/portal-auth-bapas` |
| T-04 | Operator membuka `/dashboard/pegawai` | Dialihkan ke `/dashboard/berita` |
| T-05 | Petugas surat membuka `/dashboard/klien` | Dialihkan ke `/dashboard/surat-keluar` |
| T-06 | `curl -H "Authorization: Bearer <token operator>" /api/pegawai` | 403 |
| T-07 | `curl /api/klien` tanpa token | 401 |
| T-08 | Registrasi klien publik dengan 5 foto | Baris baru di `registrasi_klien_online`, 201 |
| T-09 | Terima registrasi sebagai admin | Baris pindah ke `klien`, baris online terhapus |
| T-10 | Buku tamu publik | Baris baru di `buku_tamu` |
| T-11 | Wajib lapor publik + foto | Baris baru di `wajib_lapor` |
| T-12 | Ekspor Excel surat keluar | File `.xlsx` terunduh berisi tabel sesuai buku |
| T-13 | Unggah surat masuk PDF | File tersimpan, dapat diunduh kembali |
| T-14 | Berita: buat, edit, hapus | Tersedia di `/berita` publik |
| T-15 | `curl /api/wajib-lapor -H "Authorization: Bearer <token operator>"` | Diharapkan 403 — saat ini 200 (lihat K-04) |

## Format Pelaporan Bug

Saat menemukan bug baru, gunakan format: ID · Kategori · Judul · Tingkat keparahan · Lokasi (`file:line`) · Bukti/reproduksi · Dampak · Rekomendasi. Contoh lengkap ada di [`LAPORAN-BUG.md`](LAPORAN-BUG.md).
