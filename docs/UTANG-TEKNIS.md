# Utang Teknis

Pilihan implementasi yang menimbulkan biaya perawatan jangka panjang. Tidak diubah dalam snapshot ini.

| ID | Judul | Lokasi | Mengapa menjadi utang | Tingkat | Prioritas |
|---|---|---|---|---|---|
| T-01 | Satu koneksi MySQL, tanpa pool | `backend/db.js` | Koneksi mati tidak pulih; request berikutnya menggantung | Tinggi | P1 |
| T-02 | Skema berubah saat runtime | `backend/model/*.js` (`ensureSchema`) | DDL saat request; tidak bisa diulang/di-rollback; `.sql` tidak akurat | Tinggi | P1 |
| T-03 | Dua sumber kebenaran RBAC | `frontend/src/lib/rbac.ts` dan `backend/middleware/rbac.js` | Harus disunting berpasangan; risiko desinkron | Sedang | P2 |
| T-04 | Dua pola pemanggilan API | `frontend/src/lib/api.ts` (axios) vs `fetch` mentah di kartu beranda/landing | `fetch` tidak membawa token / tidak refresh; perilaku berbeda antar halaman | Sedang | P2 |
| T-05 | Berkas JS backend tidak bertipe | `backend/**` | Tidak ada TypeScript; typo field baru ketahuan saat runtime | Sedang | P2 |
| T-06 | Halaman monolit | `KlienPage.tsx` 2.256 baris, `SuratKeluarPage` 614, `PegawaiPage` 550 | Sulit diuji dan diubah | Sedang | P2 |
| T-07 | Bentuk respons tidak konsisten | semua `backend/route` | Klien harus menangani `message` dan `error` | Rendah | P3 |
| T-08 | Gaya callback + async campur | `suratMasukRoute`, `bukuSuratRoute` | Sulit di-debug, try/catch tidak seragam | Rendah | P3 |
| T-09 | Tanpa tes backend dan hampir tanpa tes frontend | seluruh proyek | Regresi tidak terdeteksi | Tinggi | P1 |
| T-10 | Lint gagal (62 error) | `npm run lint` | CI tidak bisa digate; banyak `any` | Sedang | P2 |
| T-11 | Puluhan komponen UI tak terpakai | `frontend/src/components/ui/*` (34 file) | Bundle npm besar; kebingungan; tidak dihapus karena berisiko | Rendah | P3 |
| T-12 | Dependensi tak terpakai | `recharts`, `vaul`, `cmdk`, `input-otp`, `next-themes`, `react-day-picker`, `react-resizable-panels`, `embla-carousel-react`, sebagian `@radix-ui/*`, `framer-motion` (hanya `ProfilePage`) | Waktu install, permukaan audit | Rendah | P3 |
| T-13 | Formulir manual tanpa skema | `frontend/src/components/landing/*FormSection.tsx`, semua modal dashboard | Validasi duplikat, mudah tidak sinkron dengan server | Sedang | P2 |
| T-14 | Mapping registrasi → klien berjongkok | `backend/route/registrasiKlienRoute.js` (~70 field) | Setiap field baru butuh ubah 3 tempat | Sedang | P2 |
| T-15 | `activity_logs.module` ENUM ditulis ulang saat log | `backend/model/activityLogModel.js` | DDL per log; race pada request bersamaan | Sedang | P2 |
| T-16 | Nama paket frontend `vite_react_shadcn_ts` | `frontend/package.json` | Tidak mencerminkan proyek | Rendah | P3 |
| T-17 | `README` lama salah fakta | sudah diganti pada snapshot | Lombang dokumentasi bertahun-tahun | Rendah | selesai |

## Catatan tentang T-11/T-12

Audit menemukan 34 komponen `frontend/src/components/ui/*`, `frontend/src/components/NavLink.tsx`, dan `frontend/src/components/landing/TeamSection.tsx` tidak diimpor di mana pun. **Tidak dihapus** pada snapshot karena:

1. Instruksi serah terima meminta pembersihan konservatif.
2. Menghapus komponen juga meminta penghapusan dependensi yang terhubung; setiap penghapusan harus diuji build.
3. Komponen tersebut berasal dari template shadcn dan mungkin dipakai kembali untuk fitur berikutnya.

Jika ingin dibersihkan, lakukan bertahap: hapus satu komponen → `npm run build` → pastikan lulus.
