# 06 — Dokumentasi Frontend

Frontend adalah SPA React 18 + TypeScript yang dibangun dengan Vite 5 dan digayakan dengan Tailwind CSS + komponen shadcn/ui.

## Entry Point

- `frontend/index.html` — memuat `/src/main.tsx`, judul "BAPAS OKU Connect", favicon `/img/logo kementrian.png`.
- `frontend/src/main.tsx` — render ke `#root`.
- `frontend/src/App.tsx` — `QueryClientProvider`, `AuthProvider`, `TooltipProvider`, dua komponen Toaster, lalu `BrowserRouter`.

## Peta Rute (`frontend/src/App.tsx`)

| Path | Komponen | Akses |
|---|---|---|
| `/` | `pages/Index` | Publik |
| `/buku-tamu` | `GuestBookPage` | Publik |
| `/registrasi-klien` | `RegistrationPage` | Publik |
| `/wajib-lapor` | `WajibLaporPage` | Publik |
| `/portal-auth-bapas` | `Login` | Publik |
| `/berita`, `/berita/:id` | `BeritaList`, `BeritaDetail` | Publik |
| `/profil/sambutan` | `SambutanPage` | Publik |
| `/profil/struktur-organisasi` | `StrukturOrganisasiPage` | Publik |
| `/profil/visi-dan-misi` | `VisiMisiPage` | Publik |
| `/profil/tugas-dan-fungsi` | `TugasFungsiPage` | Publik |
| `/profil/sejarah-singkat` | `SejarahSingkatPage` | Publik |
| `/dashboard` | `DashboardHome` | `profile` (semua role) |
| `/dashboard/berita` | `BeritaPage` | admin, operator |
| `/dashboard/survey-carousel` | `SurveyCarouselPage` | admin |
| `/dashboard/pegawai` | `PegawaiPage` | admin |
| `/dashboard/klien` | `KlienPage` | admin |
| `/dashboard/surat-keluar` | `SuratKeluarPage` | admin, petugas_surat |
| `/dashboard/surat-masuk` | `SuratMasukPage` | admin, petugas_surat |
| `/dashboard/buku-surat` | `BukuSuratPage` | admin |
| `/dashboard/kode-tipe` | `KodeTipePage` | admin |
| `/dashboard/registrasi-klien` | `RegistrasiKlienPage` | admin |
| `/dashboard/wajib-lapor` | `WajibLaporPage` | admin |
| `/dashboard/buku-tamu` | `BukuTamuPage` | admin |
| `/dashboard/profile` | `ProfilePage` | semua role |
| `/dashboard/export` | `ExportPage` | admin, petugas_surat |
| `/dashboard/activity-log` | `ActivityLogPage` | admin |
| `*` | `NotFound` | — |

Pembatasan akses dashboard dilakukan **di sisi klien** oleh `DashboardLayout` menggunakan `canAccess()` dari `frontend/src/lib/rbac.ts`. Route dashboard **tidak dibungkus `ProtectedRoute` per halaman**; cukup satu guard di layout induk.

## Autentikasi di Frontend

`frontend/src/lib/auth-context.tsx`:

1. User disimpan di `localStorage` dengan kunci `bapas_user` (objek user, bukan token).
2. Access token disimpan **di memori** di `frontend/src/lib/api.ts` (variabel modul, hilang saat refresh halaman).
3. Saat aplikasi dimuat, jika ada `bapas_user`, aplikasi memanggil `POST /api/auth/refresh` (cookie HttpOnly) untuk memperoleh access token baru.
4. Selama proses ini, layar menampilkan "Memeriksa sesi..." (`isInitializing`).
5. Jika refresh gagal karena *network*, sesi dipertahankan; jika karena respons error, logout.

`frontend/src/lib/api.ts`:
- `baseURL = import.meta.env.VITE_API_URL || ""` (relatif → lewat proxy Vite).
- Interceptor request menyisipkan `Authorization`.
- Interceptor respons: pada 401, antrean request ditahan, satu refresh dijalankan, lalu request diulang. Gagal refresh → `window.dispatchEvent(new Event("auth-expired"))`, yang ditangkap `AuthProvider` untuk logout.

## Pola Komponen

| Folder | Isi |
|---|---|
| `frontend/src/components/landing/` | Navbar, Hero, ServicesSection, NewsSection, StatsSection, SurveyCarouselSection, Footer, tiga form publik, `TeamSection` (tidak dipakai) |
| `frontend/src/components/dashboard/` | `DashboardLayout`, `DashboardSidebar`, `DashboardHeader`, `ConfirmActionDialog`, `ImageLightbox` |
| `frontend/src/components/ui/` | Komponen shadcn/ui |
| `frontend/src/hooks/` | `use-toast`, `use-mobile` |
| `frontend/src/lib/` | `api`, `auth-context`, `rbac`, `types`, `utils`, `date`, `export-utils` |

## Halaman Publik

| Halaman | Endpoint API | Status loading/error |
|---|---|---|
| Berita list | `GET /api/berita` | ada error, tanpa loading |
| Berita detail | `GET /api/berita/:id`, `POST /:id/view`, `POST /:id/share` | ada |
| Buku tamu | `POST /api/buku-tamu` | — |
| Registrasi klien | `POST /api/registrasi-klien` | — |
| Wajib lapor | `POST /api/wajib-lapor` | — |
| Statistik beranda | `GET /api/pegawai`, `GET /api/klien` | error di-log console |
| Carousel survei | `GET /api/survey-carousel` | — |

## Halaman Dashboard

| Halaman | Endpoint utama | Loading | Error |
|---|---|---|---|
| `ActivityLogPage` | `/api/activity-logs` | tidak | ada |
| `BeritaPage` | `/api/berita` (CRUD) | tidak | ada |
| `BukuSuratPage` | `/api/bukusurat` | tidak | ada |
| `BukuTamuPage` | `/api/buku-tamu` | ada | ada |
| `DashboardHome` | 6 endpoint statistik | tidak | ada |
| `ExportPage` | surat masuk/keluar, bukusurat, activity-logs | ada | ada |
| `KlienPage` (2.256 baris) | `/api/klien`, `/api/wajib-lapor/history/:id`, `/api/pegawai` | tidak | ada |
| `KodeTipePage` | `/api/bukusurat`, `/api/tipe-surat` | tidak | ada |
| `PegawaiPage` | `/api/pegawai` | tidak | ada |
| `ProfilePage` | `/api/auth/change-password` | ada | ada |
| `RegistrasiKlienPage` | `/api/registrasi-klien`, `/terima` | ada | ada |
| `SuratKeluarPage` | `/api/surat-keluar`, bukusurat, tipe-surat | ada | ada |
| `SuratMasukPage` | `/api/surat-masuk` | tidak | ada |
| `SurveyCarouselPage` | `/api/survey-carousel` | tidak | ada |
| `WajibLaporPage` | `/api/wajib-lapor` | ada | ada |

## Formulir

Tidak ada penggunaan `react-hook-form` atau `zod` di kode aktif. Semua formulir memakai atribut HTML `required` + handler submit manual (`FormData`). Formulir registrasi klien memiliki sekitar 53 field wajib.

## Ekspor Excel

`ExportPage` memakai **ExcelJS** (browser build) untuk membuat `.xlsx` per buku surat atau per jenis surat, lalu memicu unduhan via `Blob` + `<a download>`. `frontend/src/lib/export-utils.ts` berisi implementasi serupa tetapi tidak diimpor halaman mana pun.

## Styling

- Token warna dan utility kustom di `frontend/tailwind.config.ts`; variabel CSS di `frontend/src/index.css`.
- Komponen memakai `cn()` dari `frontend/src/lib/utils.ts` (clsx + tailwind-merge).

## Catatan

Detail kode mati, dependensi tak terpakai, dan potensi bug ada di [`LAPORAN-AUDIT.md`](LAPORAN-AUDIT.md) dan [`UTANG-TEKNIS.md`](UTANG-TEKNIS.md).
