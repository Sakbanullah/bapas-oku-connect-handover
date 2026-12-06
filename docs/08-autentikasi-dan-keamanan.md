# 08 — Autentikasi dan Keamanan

Dokumen ini menjelaskan bagaimana autentikasi/otorisasi bekerja dan merangkum kontrol keamanan yang ada. Daftar temuan lengkap dengan bukti ada di [`LAPORAN-KEAMANAN.md`](LAPORAN-KEAMANAN.md).

## Alur Login

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Express
    participant D as MySQL

    B->>S: POST /api/auth/login {username,password}
    S->>D: SELECT users WHERE username=?
    S->>S: bcrypt.compare(password, hash)
    S->>D: UPDATE users SET refresh_token=?
    S-->>B: Set-Cookie jwt (HttpOnly) + {accessToken, user}
    Note over B: accessToken disimpan di memori (api.ts)
    Note over B: user disimpan di localStorage (bapas_user)
```

- Access token: JWT, berlaku **15 menit**, berisi `{ id, username, name, role }`.
- Refresh token: JWT, berlaku **7 hari**, disimpan di kolom `users.refresh_token` dan di cookie HttpOnly.
- Logout: cookie dihapus, `users.refresh_token` di-set `NULL`.

## Aturan Cookie

| Atribut | Development (`NODE_ENV` ≠ production) | Production |
|---|---|---|
| `httpOnly` | ya | ya |
| `secure` | tidak | ya |
| `sameSite` | `Lax` | `None` |

`SameSite=None` hanya valid dengan `Secure`, sehingga production **wajib** HTTPS.

## Alur Refresh

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Express
    B->>S: POST /api/auth/refresh (cookie jwt)
    S->>S: cari refresh_token di DB, jwt.verify
    S-->>B: { accessToken } baru
```

- Refresh token **tidak dirotasi**: token yang sama dipakai sampai logout/expired.
- Jika login di perangkat lain, token lama di DB tertimpa; perangkat lama tidak dapat refresh.

## Otorisasi

Frontend: `frontend/src/lib/rbac.ts` → `MODULE_ACCESS`, `ROUTE_MODULE`, `canAccess()`, `homeFor()`. `DashboardLayout` menolak navigasi ke modul yang tidak diizinkan.

Backend: `backend/middleware/rbac.js` → `requireRole(module)` dipasang di `server.js` untuk sebagian router.

> Penting: otorisasi **hanya** ditegakkan di frontend untuk beberapa modul (mis. `wajib-lapor`, `buku-tamu`, `survey-carousel`). Frontend bisa dilewati dengan memanggil API langsung.

## Tabel Kontrol

| Kontrol | Status | Catatan |
|---|---|---|
| Hash password bcrypt | Ada | `authRoute.js` |
| JWT verification | Ada | `authMiddleware.js` |
| Token kedaluwarsa singkat | Ada | 15 menit |
| Refresh token rotasi | **Tidak** | — |
| Invalidasi access token saat logout | **Tidak** | Token tetap sah hingga 15 menit |
| Secret JWT wajib dari env | **Tidak** | Ada fallback hardcoded |
| Rate limit login | **Tidak** | Tidak ada library rate-limit |
| Helmet / header keamanan | **Tidak** | Tidak ada |
| CORS terbatas origin | **Tidak** | `origin: true` mencerminkan origin apa pun |
| Validasi input server-side | **Sebagian** | Hanya beberapa route |
| Validasi tipe berkas unggahan | **Tidak** | Multer tanpa `fileFilter` |
| Batas ukuran unggahan | **Sebagian** | Hanya registrasi klien & wajib lapor |
| Folder uploads publik | **Ya (risiko)** | Semua berkas dapat dibaca tanpa login bila nama diketahui |
| SQL injection | Tidak ditemukan | Semua query memakai `?` |
| CSRF | Rentan sebagian | Cookie `SameSite=Lax` di dev membantu; production `None` menghilangkan proteksi berbasis cookie |
| XSS | Risiko rendah | React meng-escape teks; tidak ditemukan `dangerouslySetInnerHTML` |

## Data Sensitif

- `backend/sql/bapasoku.sql` pada riwayat repository asli memuat data sungguhan (hash password, refresh token, data pribadi). Snapshot ini **menghapus seluruh baris `INSERT`**.
- `backend/.env` pernah tercatat di riwayat commit lama. Snapshot ini tidak menyertakannya; gunakan `backend/.env.example`.
- Folder `uploads/` berisi foto klien dan berkas surat. Tidak disertakan dalam snapshot.

**Rekomendasi wajib:** rotasi `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET`, dan password database karena nilainya pernah berada di riwayat repository. Nilai lama tidak ditampilkan di dokumentasi ini.

## Ringkasan Prioritas

| Prioritas | Temuan |
|---|---|
| P0 | Secret JWT fallback hardcoded; rotasi kredensial; visibility repository |
| P1 | CORS terbuka; tanpa rate limit; token tidak dirotasi; folder uploads publik |
| P2 | `requireRole` belum dipasang di wajib-lapor, buku-tamu, survey-carousel; multer tanpa `fileFilter` |
| P3 | Konsistensi bentuk error; header keamanan (helmet) |
