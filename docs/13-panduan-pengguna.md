# 13 — Panduan Pengguna

Panduan pemakaian berdasarkan fitur yang **ada di kode**. Alur yang belum berjalan penuh ditandai.

## Untuk Pengunjung (tanpa login)

| Halaman | URL | Kegunaan |
|---|---|---|
| Beranda | `/` | Sambutan, layanan, berita, statistik pegawai, carousel survei |
| Profil instansi | `/profil/sambutan`, `/profil/struktur-organisasi`, `/profil/visi-dan-misi`, `/profil/tugas-dan-fungsi`, `/profil/sejarah-singkat` | Informasi kelembagaan |
| Berita | `/berita` | Daftar berita; klik untuk detail |
| Buku Tamu | `/buku-tamu` | Isi nama, alamat, keperluan, program, petugas penerima, nomor HP |
| Registrasi Klien | `/registrasi-klien` | Formulir panjang + unggah 5 foto |
| Wajib Lapor | `/wajib-lapor` | Isi data wajib lapor + foto |

> Statistik jumlah klien di beranda hanya tampil untuk pengguna yang sudah login sebagai admin; pengunjung melihat angka 0.

## Untuk Pegawai — Login

1. Buka `/portal-auth-bapas`.
2. Masukkan username dan password akun yang diberikan admin.
3. Setelah login, Anda diarahkan otomatis sesuai peran:
   - Admin → `/dashboard`
   - Operator → `/dashboard/berita`
   - Petugas surat → `/dashboard/surat-keluar`

Jika muncul "Username atau password salah", periksa kembali atau hubungi admin.

## Peran dan Menu

| Menu | Admin | Operator | Petugas Surat |
|---|---|---|---|
| Dashboard | ✔ | | |
| Pegawai | ✔ | | |
| Klien | ✔ | | |
| Permintaan Registrasi | ✔ | | |
| Wajib Lapor | ✔ | | |
| Buku Tamu | ✔ | | |
| Berita | ✔ | ✔ | |
| Survei SPAK/SPKP | ✔ | | |
| Surat Keluar | ✔ | | ✔ |
| Surat Masuk | ✔ | | ✔ |
| Master Buku | ✔ | | |
| Kode Tipe | ✔ | | |
| Export Excel | ✔ | | ✔ |
| Activity Log | ✔ | | |
| Ganti Password (ikon profil) | ✔ | ✔ | ✔ |

## Fungsi Utama per Modul

### Klien (admin)
- Daftar klien dewasa (BKD) dan anak (BKA), pencarian, tambah, ubah, hapus.
- Lihat berkas pendaftaran dan riwayat wajib lapor per klien.
- Data diperbarui dari hasil "Terima" registrasi online.

### Permintaan Registrasi (admin)
- Melihat kiriman formulir publik.
- **Terima** → data dipindah ke daftar klien.
- **Tolak** → menghapus kiriman.

### Surat Masuk / Surat Keluar (admin, petugas surat)
- Catat surat dengan tanggal, nomor, asal/tujuan, perihal.
- Unggah berkas (PDF).
- Surat keluar memakai nomor urut per buku dan kode tipe.

### Master Buku & Kode Tipe (admin)
- Atur buku surat dan kode tipenya. Menghapus buku juga menghapus tipenya.

### Berita (admin, operator)
- Buat, ubah, hapus berita; unggah gambar.
- Jumlah dilihat dan dibagikan otomatis dari halaman publik.

### Export Excel (admin, petugas surat)
- Pilih tahun dan jenis surat → unduh `.xlsx` per buku surat.

### Activity Log (admin)
- Melihat catatan login dan perubahan data.

### Ganti Password (semua role)
- Masukkan password lama dan baru. Tidak ada aturan kekuatan password.

### Buku Tamu, Wajib Lapor (admin)
- Melihat daftar dan menghapus entri.

### Survei SPAK/SPKP (admin)
- Mengelola gambar carousel yang tampil di beranda.

## Tips

- Setelah login, sesi diperpanjang otomatis selama browser tidak ditutup dan refresh token masih berlaku (7 hari).
- Menutup semua tab lalu membuka kembali dapat memicu "Memeriksa sesi..."; tunggu sebentar.
- Unggahan foto yang terlalu besar dapat gagal. Batas 5 MB berlaku untuk registrasi dan wajib lapor; batas unggahan dashboard tidak ditentukan.
