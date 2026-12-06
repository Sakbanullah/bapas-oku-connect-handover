# 03 — Arsitektur Sistem

## Gambaran Umum

Aplikasi menggunakan arsitektur **klien–server** dengan dua proses terpisah:

- **Frontend SPA** (React + Vite) yang dijalankan di browser.
- **Backend REST API** (Express) yang mengakses MySQL.

Saat development, Vite mem-proxy permintaan `/api` dan `/uploads` ke `http://localhost:5000` (`frontend/vite.config.ts`). Saat deployment, `VITE_API_URL` menentukan origin backend secara eksplisit, tetapi fallback-nya adalah URL relatif sehingga proxy server produksi (Nginx/Apache) harus menghubungkan `/api` ke backend.

```mermaid
flowchart LR
    U[Pengunjung / Pegawai] -->|HTTP| B[Browser<br/>React SPA]
    B -->|fetch / axios<br/>/api/*| V{Vite dev proxy<br/>atau reverse proxy}
    V -->|HTTP| E[Express API :5000]
    E -->|mysql2 pool/connection| D[(MySQL<br/>bapasoku)]
    E -->|static| F[Folder uploads/]
    B -->|img /uploads/*| V
    V -->|HTTP| F
```

## Lapisan Frontend

| Lapisan | Lokasi | Tanggung jawab |
|---|---|---|
| Entry point | `frontend/src/main.tsx` | Mount React ke `#root` |
| Router | `frontend/src/App.tsx` | Semua rute (publik, profil, dan dashboard) |
| Guard rute | `frontend/src/components/dashboard/DashboardLayout.tsx` | Cek login + role via `canAccess()` |
| Akses API | `frontend/src/lib/api.ts` | Instance axios, interceptors token, antrean refresh |
| Sesi | `frontend/src/lib/auth-context.tsx` | Simpan user di `localStorage`, refresh sesi saat load |
| RBAC | `frontend/src/lib/rbac.ts` | `MODULE_ACCESS`, `ROUTE_MODULE`, `homeFor()` |
| Halaman | `frontend/src/pages/`, `frontend/src/pages/dashboard/` | Komponen per fitur |
| UI | `frontend/src/components/ui/` | Komponen shadcn/ui (Radix) |

### Pola pemanggilan API di frontend

Ada dua pola yang hidup berdampingan:

1. **`apiClient` (axios)** dari `frontend/src/lib/api.ts` — dipakai oleh dashboard dan `auth-context`. Otomatis menyisipkan `Authorization: Bearer <token>` dan menyegarkan token saat 401.
2. **`fetch` mentah** ke path relatif `/api/...` — dipakai beberapa bagian landing (`NewsSection`, `SurveyCarouselSection`, `StatsSection`, `BeritaList`, `BeritaDetail`, dan tiga form publik). Pola ini **tidak** melewati interceptor, sehingga tidak otomatis membawa token.

## Lapisan Backend

```mermaid
flowchart TD
    S[server.js] --> M1[cors origin:true + credentials]
    M1 --> M2[express.json]
    M2 --> M3[cookie-parser]
    M3 --> M4[static /uploads]
    M4 --> R{Router /api/*}
    R --> A1[authMiddleware<br/>verifikasi JWT]
    A1 --> A2[requireRole<br/>cek peran per modul]
    A2 --> RT[route/*.js]
    RT --> MD[model/*.js]
    MD --> DB[(MySQL)]
```

| Lapisan | Lokasi | Tanggung jawab |
|---|---|---|
| Bootstrap | `backend/server.js` | Middleware global, statics, pemasangan router |
| Koneksi DB | `backend/db.js` | `mysql.createConnection` (single connection) + log status |
| Autentikasi | `backend/middleware/authMiddleware.js` | Verifikasi JWT access token |
| Otorisasi | `backend/middleware/rbac.js` | `requireRole(module)` + `MODULE_ACCESS` |
| Route | `backend/route/*.js` | Validasi sederhana, unggah berkas, logging aktivitas |
| Model | `backend/model/*.js` | Query MySQL, beberapa dengan `ensureSchema()` (auto-migrasi) |
| Utilitas | `backend/utils/klienRegistrationPdf.js` | Membuat PDF formulir registrasi |

### Catatan penting

- `ensureSchema()` di beberapa model menjalankan `ALTER TABLE`/`CREATE TABLE` saat pertama kali dipanggil, sehingga **skema database berubah otomatis dari kode**. Lihat [`04-dokumentasi-database.md`](04-dokumentasi-database.md).
- Koneksi database memakai satu `mysql.createConnection`, bukan pool. Koneksi yang terputus tidak dipulihkan otomatis.
- `activity_logs.module` adalah ENUM; model menulis ulang definisi ENUM setiap kali mencatat aktivitas dengan modul baru.

## Alur Data Penting

### Registrasi klien online

```mermaid
sequenceDiagram
    participant P as Pengunjung
    participant FE as Formulir (React)
    participant BE as Express
    participant DB as MySQL

    P->>FE: Isi 49+ field + 5 foto
    FE->>BE: POST /api/registrasi-klien (multipart)
    BE->>BE: Validasi 16 field wajib
    BE->>DB: INSERT registrasi_klien_online
    BE-->>FE: { id, message }
    Note over P,DB: Admin melihat data di /dashboard/registrasi-klien
    Admin->>BE: POST /api/registrasi-klien/terima { id }
    BE->>DB: BEGIN TRANSACTION
    BE->>DB: INSERT klien (source_registrasi_id)
    BE->>DB: DELETE registrasi_klien_online WHERE id
    BE->>DB: COMMIT
    Note over DB: Tabel arsip registrasi_klien_diterima
    Note over DB: ada di skema tetapi tidak<br/>ditulis oleh alur ini (lihat LAPORAN-BUG B-03)
```

### Klien wajib lapor

```mermaid
sequenceDiagram
    participant K as Klien / Warga
    participant FE as Formulir Wajib Lapor
    participant BE as Express
    participant DB as MySQL

    K->>FE: Isi data + foto
    FE->>BE: POST /api/wajib-lapor
    BE->>DB: INSERT wajib_lapor
    BE-->>FE: 201 { message }
```
