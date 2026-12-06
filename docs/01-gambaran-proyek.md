# 01 — Gambaran Proyek

## Ringkasan

**BAPAS OKU Connect** adalah aplikasi web full-stack yang dibuat untuk mendukung operasional Balai Pemasyarakatan (Bapas) Kelas II OKU Induk, Kementerian Hukum dan Hak Asasi Manusia Republik Indonesia. Aplikasi menyatukan dua sisi dalam satu proyek:

1. **Situs publik** — informasi kelembagaan, berita, dan formulir layanan yang dapat diisi masyarakat atau klien.
2. **Dashboard internal** — pengelolaan data kepegawaian, klien pemasyarakatan, surat menyurat, buku tamu, dan registrasi klien online.

## Latar Belakang

Proyek ini dikerjakan sebagai bagian dari program magang **MagangHub** di Bapas Kelas II OKU Induk oleh dua mahasiswa developer.

| Item | Keterangan |
|---|---|
| Nama proyek | BAPAS OKU Connect |
| Instansi | Bapas Kelas II OKU Induk |
| Program | MagangHub |
| Jumlah developer | 2 orang |
| Durasi pengembangan | Sekitar 2 bulan |
| Teknologi | React + TypeScript + Vite, Express + MySQL |
| Status saat serah terima | Fungsional di lingkungan lokal; belum di-deploy ke produksi |

> Perkara tanggal pasti masa magang dan status persetujuan institusi **belum dapat diverifikasi** dari isi repository. Jangan menganggap status deployment sudah final tanpa konfirmasi pihak instansi.

## Pengguna dan Peran

| Peran | Sasaran kontrol akses |
|---|---|
| `admin` | Akses penuh seluruh modul dashboard |
| `operator` | Modul berita (pengelolaan konten) |
| `petugas_surat` | Modul surat masuk, surat keluar, dan ekspor Excel |
| Pengunjung (tanpa login) | Situs publik dan formulir layanan yang memang terbuka |

Peta akses ini didefinisikan di `frontend/src/lib/rbac.ts` (frontend) dan `backend/middleware/rbac.js` (backend).

## Ruang Lingkup

### Termasuk dalam lingkup

- Situs publik: beranda, berita, halaman profil instansi, buku tamu, registrasi klien, wajib lapor.
- Dashboard admin dengan autentikasi dan pembatasan peran.
- CRUD data: pegawai, klien, registrasi klien online, wajib lapor, buku tamu, berita, carousel survei, surat masuk, surat keluar, buku surat, kode tipe surat.
- Unggah berkas (foto klien, berkas surat, gambar berita).
- Ekspor data surat ke Excel.
- Activity log.

### Tidak termasuk / belum selesai

- Deployment ke server produksi.
- Nirkabel uji otomatis untuk alur utama.
- Integrasi dengan sistem eksternal (misalnya SDP/Bapas Layanan nasional).
- Kontrol akses granular per data.

Detail daftar pekerjaan yang belum selesai ada di [`14-backlog-serah-terima.md`](14-backlog-serah-terima.md).

## Tujuan Serah Terima

Repository ini dibuat sebagai **snapshot bersih** untuk pengembang magang berikutnya agar:

1. Seluruh kode sumber dan konfigurasi yang diperlukan tersedia dalam satu tempat.
2. Setiap kekurangan, bug, dan risiko keamanan tercatat jujur — tidak ada yang disembunyikan.
3. Pengembangan berikutnya dimulai dari pemahaman yang akurat, bukan asumsi.
