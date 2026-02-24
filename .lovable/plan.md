
# 🏛️ Website Instansi BAPAS Kelas II OKU Induk — Frontend Lengkap

Sistem website instansi profesional terintegrasi dengan data dummy, siap dikoneksikan ke backend Express/MongoDB Anda.

---

## 🌐 BAGIAN PUBLIK — Landing Page

### 1. Navbar & Hero
- Navbar dengan logo instansi dan menu: Beranda, Profil, Layanan, Berita, Kontak
- Hero section full-width dengan judul "BAPAS KELAS II OKU INDUK" dan gambar latar
- Desain mengikuti referensi yang sudah ada

### 2. Statistik Dinamis (CountUp Animation)
- **Baris atas (3 kartu):** Pejabat Struktural, Fungsional Umum, Pembimbing Kemasyarakatan
- **Baris bawah (2 kartu):** Klien Dewasa, Klien Anak
- Animasi angka berjalan saat scroll ke section

### 3. Profil Instansi
- Layout: gambar di kiri, deskripsi profil di kanan (lebih rapi, tidak menumpuk)
- Section **Tugas dan Fungsi**: Tugas (1 kalimat), Fungsi (4 poin)
- Section **Wilayah Kerja**

### 4. Layanan Kami
- 3 kartu layanan dengan gambar dan judul

### 5. Struktur Organisasi (Team)
- **Baris atas:** Kepala, Pejabat, PK, Kepegawaian
- **Baris bawah:** BKD, BKA
- Icon default jika foto kosong

### 6. Berita Terbaru
- 3 berita terbaru dalam card dengan tanggal, gambar, judul
- Tombol "Lihat Semua Berita"

### 7. Halaman Berita Lengkap
- Daftar semua berita dengan pagination dan filter tanggal
- Detail berita: judul, gambar, tanggal, isi lengkap + sidebar berita terdahulu

### 8. Footer / Informasi Kontak
- Alamat, Telepon, Email
- Icon sosial media (Facebook, Instagram, YouTube)

---

## 🔐 BAGIAN PRIVATE — Sistem Login

### 9. Halaman Login
- Form username & password
- 3 akun bawaan (data dummy):
  - **Admin** — akses penuh
  - **Operator** — kelola berita & landing page
  - **Petugas Surat** — kelola surat masuk & keluar
- Redirect ke dashboard sesuai role setelah login

---

## 📊 DASHBOARD

### 10. Sidebar & Layout Dashboard
- Sidebar navigasi dengan menu sesuai role user
- Header dengan info user yang login dan tombol logout

### 11. Dashboard Utama (Admin)
- Ringkasan statistik: Total Job, Pending, In Progress, Completed
- Pie chart status job, Bar chart per pegawai
- Ranking pegawai berdasarkan penyelesaian job
- Jumlah overdue

### 12. CRUD Berita
- Tabel daftar berita, form tambah/edit/hapus
- Upload gambar berita

### 13. CRUD Pegawai
- Tabel daftar pegawai dengan nama, jabatan, foto
- Form tambah/edit/hapus, icon default jika foto kosong

### 14. CRUD Klien
- Filter berdasarkan tipe (BKD / BKA)
- Tabel + form CRUD

### 15. Job Assignment & Monitoring
- Form assign job ke pegawai dengan prioritas dan deadline
- Tabel job dengan filter status
- Update status job (pending → in_progress → completed)
- SLA tracking (overdue indicator)

### 16. Activity Log
- Tabel log aktivitas: user, action, module, deskripsi, waktu
- Filter berdasarkan module

---

## 📨 MANAJEMEN SURAT

### 17. Surat Keluar
- Form input: tanggal, buku surat (dropdown), kode tipe (dropdown per buku), nomor urut (auto-suggest + manual), alamat tujuan, perihal
- Format nomor otomatis: `WP.6.PAS.26-{KODE_BUKU}.{KODE_TIPE}-{NOMOR_URUT}`
- Validasi nomor tidak duplikat
- Upload arsip PDF
- Tabel daftar surat keluar

### 18. Surat Masuk
- Form input: tanggal, nomor surat, surat dari, perihal, buku, upload PDF
- Tabel daftar surat masuk

### 19. Master Buku Surat
- CRUD buku surat (PR, KU, OT, SDM, SA, PB, UM, PW, PK)
- Admin bisa tambah/edit/hapus buku

### 20. Master Kode Tipe Surat
- CRUD kode tipe per buku surat
- Dropdown: "01.01 - Kebijakan Pengawasan" (yang tersimpan: 01.01)

---

## 📤 EXPORT EXCEL

### 21. Export Surat Masuk & Surat Keluar
- Pilih jenis surat (masuk / keluar)
- Pilih tahun data yang akan di-export
- Filter per buku surat (opsional)
- Hasil download file .xlsx

---

## 🎨 DESAIN & UX
- Warna tema navy/dark blue sesuai referensi instansi
- Responsive untuk desktop dan mobile
- Semua data menggunakan dummy data yang realistis
- Toast notification untuk aksi CRUD
- Konfirmasi dialog untuk hapus data
