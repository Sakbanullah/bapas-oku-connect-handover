# 04 — Dokumentasi Database

Sumber skema: `backend/sql/bapasoku.sql` (snapshot ini **hanya berisi struktur**, seluruh baris `INSERT` dihapus karena berisi data pribadi dan kredensial).

> **Catatan drift:** sebagian tabel/kolom dibuat atau diubah oleh kode saat runtime melalui fungsi `ensureSchema()` di folder `backend/model/`. Artinya isi file `.sql` saja **tidak cukup** untuk mereproduksi database yang dipakai kode. Tabel yang hanya dibuat runtime harus tersedia setelah backend pertama kali dijalankan, atau dibuat manual (lihat bagian "Skema runtime").

## Daftar Tabel

| Tabel | Dibuat oleh | Tujuan |
|---|---|---|
| `users` | `.sql` | Akun dashboard dan refresh token |
| `pegawai` | `.sql` | Data pegawai dan berkas pendukung |
| `klien` | `.sql` + runtime | Data klien pemasyarakatan |
| `registrasi_klien_online` | `.sql` + runtime | Kiriman formulir registrasi dari publik |
| `registrasi_klien_diterima` | `.sql` | Arsip registrasi yang diterima (tabel ada, alur tidak menulis) |
| `wajib_lapor` | **runtime** | Laporan wajib lapor |
| `wajib_lapor_history` | **runtime** (dirujuk `klienModel.js`) | Riwayat wajib lapor per klien |
| `buku_tamu` | `.sql` + runtime | Data buku tamu |
| `berita` | `.sql` + runtime (`view_count`) | Berita publik |
| `survey_carousel` | **runtime** | Gambar carousel survei di beranda |
| `surat_masuk` | `.sql` | Surat masuk |
| `surat_keluar` | `.sql` | Surat keluar |
| `bukusurat` | `.sql` | Master buku surat |
| `tipe_surat` | `.sql` | Kode tipe surat per buku |
| `activity_logs` | `.sql` + runtime (ENUM) | Jejak aktivitas pengguna |

## ERD

```mermaid
erDiagram
    users {
        int id PK
        varchar nama
        varchar username UK
        varchar password
        enum role
        varchar refresh_token
    }
    bukusurat {
        int id PK
        varchar kode UK
        varchar nama
    }
    tipe_surat {
        int id PK
        varchar buku_kode FK
        varchar kode
        varchar nama
    }
    surat_keluar {
        int id PK
        int buku_id
        varchar kode_tipe
        varchar nomor_surat
    }
    registrasi_klien_online {
        int id PK
        varchar email
        varchar nama_lengkap
        enum kategori_klien
    }
    klien {
        int id PK
        int source_registrasi_id
        varchar nama
        enum type
    }
    wajib_lapor {
        int id PK
        varchar nama
    }
    wajib_lapor_history {
        int id PK
        int client_id
    }
    bukusurat ||--o{ tipe_surat : "kode"
    bukusurat ||--o{ surat_keluar : "buku_id (tanpa FK)"
    registrasi_klien_online ||--o| klien : "source_registrasi_id (tanpa FK)"
    klien ||--o{ wajib_lapor_history : "client_id (tanpa FK)"
```

Hanya **satu foreign key** yang benar-benar didefinisikan di `.sql`: `tipe_surat.buku_kode → bukusurat.kode` (`ON DELETE CASCADE`). Relasi lain hanya logis, tanpa constraint.

## Detail Tabel

### `users`
| Kolom | Tipe | Null | Default | Keterangan |
|---|---|---|---|---|
| id | int | Tidak | AUTO_INCREMENT | PK |
| nama | varchar(100) | Tidak | — | Nama tampilan |
| username | varchar(50) | Tidak | — | UNIQUE |
| password | varchar(255) | Tidak | — | Hash bcrypt |
| role | enum('admin','operator','petugas_surat') | Tidak | — | Peran akses |
| refresh_token | varchar(500) | Ya | NULL | Satu token aktif per user |
| created_at, updated_at | timestamp | — | CURRENT_TIMESTAMP | |

### `pegawai`
`id`, `nama` (NN), `nip`, `jabatan` (NN), `kategori` (NN), `foto` varchar(500), `zip_file_name`, `zip_file_path`, `created_at`, `updated_at`. Tidak ada UNIQUE pada `nip`.

### `klien`
Tabel utama data klien. Kolom inti: `nama`, `type` enum('BKD','BKA'), `jenis_kelamin`, `agama`, `tindak_pidana`, `perkara`, `program`, `jenis_laporan`, `alamat_lengkap`, nomor HP klien dan penjamin, data keluarga (ayah/ibu/pasangan/anak), nomor register/SK, `upt_asal`, `masa_pembimbingan`, tiga tanggal pembimbingan, `nama_pk`, dan lima kolom foto (`foto_tampak_depan/kanan/kiri`, `foto_ciri_khusus`, `foto_cacat_tubuh`).

**Catatan**: di `.sql`, `jenis_kelamin` bertipe `varchar(30)`; di kode runtime (`klienModel.js`) kolom ini dibuat sebagai `ENUM('L','P')`. Pemetaan dari registrasi mengirim nilai `L/P/LAINNYA` (`JENIS_KELAMIN_TO_KLIEN` di `registrasiKlienRoute.js`), sehingga nilai `LAINNYA` berpotensi ditolak oleh ENUM runtime. Lihat `LAPORAN-BUG.md` B-01.

### `registrasi_klien_online`
Kolom formulir publik. Email dan nama_lengkap NOT NULL; tidak ada UNIQUE pada email. Sebagian besar kolom tambahan (status_perkawinan, kewarganegaraan, data orang tua/pasangan/anak, tinggi/berat badan) ditambahkan runtime oleh `registrasiKlienModel.ensureSchema()`, bukan di `.sql`.

### `registrasi_klien_diterima`
Arsip registrasi; PK `archive_id`. Tidak ada UNIQUE pada `registrasi_online_id` dan tidak ada FK ke `klien`. Berdasarkan pembacaan kode, alur `/terima` **tidak menulis** ke tabel ini (lihat `LAPORAN-BUG.md` B-03).

### `wajib_lapor` (runtime)
Dibuat oleh `wajibLaporModel.ensureSchema()`: `nama`, `tempat_tinggal`, `no_tlpn`, `kegiatan_hari_ini`, `foto`, timestamp, beserta beberapa kolom lama yang dibuat nullable untuk migrasi. Tidak ada di `.sql`.

### `buku_tamu`
`nama_lengkap`, `alamat`, `keperluan` enum (4 nilai), `keperluan_lainnya`, `program` enum, `program_lainnya`, `nama_petugas`, `no_handphone`, timestamp.

### `berita`
`judul`, `isi`, `tanggal`, `gambar`, `like_count`, `share_count`, `view_count` (ditambahkan runtime), `created_at`.

### `surat_masuk` / `surat_keluar`
`surat_masuk`: `tanggal`, `nomor_surat`, `surat_dari`, `perihal`, `file_name`, `file_path`.
`surat_keluar`: `tanggal`, `nomor_surat`, `buku_id`, `kode_tipe`, `nomor_urut`, `alamat_tujuan`, `perihal`, `file_*`, `created_by`. Indeks pada `buku_id`, `kode_tipe`, `nomor_surat` tetapi bukan UNIQUE dan tanpa FK.

### `tipe_surat`
UNIQUE `(buku_kode, kode)`; FK `buku_kode → bukusurat.kode` dengan `ON DELETE CASCADE`. Menghapus buku surat akan menghapus seluruh tipenya.

### `activity_logs`
`module` adalah ENUM yang **ditulis ulang oleh kode** setiap kali ada modul baru (`activityLogModel.js`). Nilai awal di `.sql`: `BERITA, PEGAWAI, KLIEN, SURAT, AUTH`; kode juga menulis `REGISTRASI`, `WAJIB_LAPOR`, `BUKU_TAMU`, `SURVEY`.

### `survey_carousel` (runtime)
`judul`, `jenis`, `gambar`, timestamp. Tidak ada di `.sql`; dibuat oleh `surveyCarouselModel.ensureSchema()`.

## Skema Runtime dan Migrasi

| Model | Operasi |
|---|---|
| `registrasiKlienModel.js` | Menambah 16+ kolom NOT NULL ke `registrasi_klien_online`, menulis ulang enum `status_perkawinan`, menghapus kolom lama `kelurahan/kecamatan/kabupaten` |
| `klienModel.js` | Menambah kolom dari `KLIEN_TABLE_COLUMNS` ke `klien` |
| `wajibLaporModel.js` | `CREATE TABLE wajib_lapor`, rename kolom lama |
| `bukuTamuModel.js` | `CREATE TABLE buku_tamu` bila belum ada |
| `surveyCarouselModel.js` | `CREATE TABLE survey_carousel` |
| `beritaModel.js` | `ALTER TABLE berita ADD COLUMN view_count` |
| `activityLogModel.js` | `ALTER TABLE activity_logs MODIFY COLUMN module ENUM(...)` |

Script migrasi manual yang disertakan:

| File | Fungsi |
|---|---|
| `backend/migrate_passwords.js` | Menambah `users.refresh_token` bila belum ada; meng-hash ulang password yang belum bcrypt |
| `backend/scripts/migrate_status_perkawinan.js` | Menyeragamkan nilai `status_perkawinan` menjadi dipisah spasi |
| `backend/scripts/check_status_values.js` | Read-only: mencetak nilai DISTINCT `status_perkawinan` |

## Rekomendasi (belum dikerjakan)

Lihat [`LAPORAN-BUG.md`](LAPORAN-BUG.md) dan [`UTANG-TEKNIS.md`](UTANG-TEKNIS.md): satukan skema ke satu sistem migrasi, hilangkan `ALTER` saat request berjalan, tambahkan FK untuk relasi logis.
