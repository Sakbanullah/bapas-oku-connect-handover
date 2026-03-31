import { User, Berita, Pegawai, Klien, Job, ActivityLog, BukuSurat, KodeTipe, SuratKeluar, SuratMasuk } from "./types";

export const dummyUsers: User[] = [
  { id: "1", name: "Administrator", username: "admin", password: "admin123", role: "admin" },
  { id: "2", name: "Operator Landing", username: "operator", password: "operator123", role: "operator" },
  { id: "3", name: "Petugas Surat", username: "surat", password: "surat123", role: "petugas_surat" },
];

export const dummyBerita: Berita[] = [
  { id: "1", judul: "Kunjungan Kerja Kepala Kanwil ke Bapas Kelas II OKU", isi: "Kepala Kantor Wilayah Kementerian Hukum dan HAM Sumatera Selatan melakukan kunjungan kerja ke Balai Pemasyarakatan (Bapas) Kelas II OKU Induk dalam rangka monitoring dan evaluasi kinerja. Kunjungan ini disambut langsung oleh Kepala Bapas beserta seluruh jajaran. Dalam kesempatan tersebut, Kepala Kanwil memberikan arahan terkait peningkatan kualitas pelayanan pemasyarakatan dan pentingnya pembimbingan klien yang efektif.", gambar: "", tanggal: "2026-02-20", createdBy: "Admin" },
  { id: "2", judul: "Sosialisasi Program Reintegrasi Sosial bagi Klien Pemasyarakatan", isi: "Bapas Kelas II OKU Induk mengadakan kegiatan sosialisasi program reintegrasi sosial bagi klien pemasyarakatan. Kegiatan ini bertujuan untuk memberikan pemahaman kepada klien tentang pentingnya reintegrasi sosial setelah menjalani masa pidana. Para peserta mendapatkan materi tentang keterampilan hidup, peluang kerja, dan dukungan komunitas.", gambar: "", tanggal: "2026-02-15", createdBy: "Admin" },
  { id: "3", judul: "Pelatihan Peningkatan Kapasitas Pembimbing Kemasyarakatan", isi: "Dalam rangka meningkatkan kompetensi Pembimbing Kemasyarakatan, Bapas Kelas II OKU Induk menyelenggarakan pelatihan peningkatan kapasitas. Pelatihan ini menghadirkan narasumber dari Direktorat Jenderal Pemasyarakatan dan akademisi. Materi yang dibahas meliputi teknik konseling, case management, dan pembuatan litmas.", gambar: "", tanggal: "2026-02-10", createdBy: "Admin" },
  { id: "4", judul: "Bapas OKU Induk Gelar Apel Pagi dan Doa Bersama", isi: "Seluruh pegawai Bapas Kelas II OKU Induk melaksanakan apel pagi yang diikuti dengan doa bersama sebagai rutinitas memulai hari kerja. Kegiatan ini dipimpin langsung oleh Kepala Bapas.", gambar: "", tanggal: "2026-02-05", createdBy: "Admin" },
  { id: "5", judul: "Penyuluhan Hukum di Kecamatan Baturaja Timur", isi: "Tim Bapas Kelas II OKU Induk melakukan penyuluhan hukum kepada masyarakat di Kecamatan Baturaja Timur tentang peran dan fungsi Balai Pemasyarakatan dalam sistem peradilan pidana.", gambar: "", tanggal: "2026-01-28", createdBy: "Admin" },
];

export const dummyPegawai: Pegawai[] = [
  { id: "1", nama: "Drs. Ahmad Sudirman, M.H.", jabatan: "Kepala Bapas", kategori: "kepala" },
  { id: "2", nama: "Hendra Wijaya, S.H., M.H.", jabatan: "Pejabat Struktural", kategori: "pejabat" },
  { id: "3", nama: "Siti Rahayu, S.Psi.", jabatan: "Pembimbing Kemasyarakatan", kategori: "pk" },
  { id: "4", nama: "Rini Marlina, S.E.", jabatan: "Kepegawaian", kategori: "kepegawaian" },
  { id: "5", nama: "Budi Santoso, S.H.", jabatan: "PK Bimbingan Klien Dewasa", kategori: "bkd" },
  { id: "6", nama: "Dewi Kartika, S.Sos.", jabatan: "PK Bimbingan Klien Anak", kategori: "bka" },
];

export const dummyKlien: Klien[] = [
  {
    id: "1",
    nama: "Andi Pratama",
    jenisKelamin: "L",
    type: "BKD",
    tindakPidana: "Narkotika",
    program: "Rehabilitasi dan Edukasi",
    lamaPidana: "1 Tahun",
    ekspirasiAkhir: "2027-01-15",
    kelurahan: "Cibinong",
    kecamatan: "Cibinong",
    kabupaten: "Bogor",
    keterangan: "Sedang dalam pengawasan rutin",
  },
  {
    id: "2",
    nama: "Bambang Susilo",
    jenisKelamin: "L",
    type: "BKD",
    tindakPidana: "Pencurian",
    program: "Pemulihan Psikososial",
    lamaPidana: "6 Bulan",
    ekspirasiAkhir: "2026-08-01",
    kelurahan: "Bantarjati",
    kecamatan: "Bogor Utara",
    kabupaten: "Bogor",
    keterangan: "Aktif ikuti program mentoring",
  },
  {
    id: "3",
    nama: "Citra Dewi",
    jenisKelamin: "P",
    type: "BKD",
    tindakPidana: "Penipuan",
    program: "Pendampingan Kerja",
    lamaPidana: "8 Bulan",
    ekspirasiAkhir: "2026-09-12",
    kelurahan: "Setiabudi",
    kecamatan: "Setiabudi",
    kabupaten: "Jakarta Selatan",
    keterangan: "Sedang persiapan reintegrasi",
  },
  {
    id: "4",
    nama: "Dimas Aditya",
    jenisKelamin: "L",
    type: "BKA",
    tindakPidana: "Pencurian",
    program: "Rehabilitasi Anak",
    lamaPidana: "4 Bulan",
    ekspirasiAkhir: "2026-06-20",
    kelurahan: "Cengkareng Barat",
    kecamatan: "Cengkareng",
    kabupaten: "Jakarta Barat",
    keterangan: "Butuh pendampingan keluarga",
  },
  {
    id: "5",
    nama: "Eka Saputra",
    jenisKelamin: "L",
    type: "BKA",
    tindakPidana: "Narkotika",
    program: "Terapi Kelompok",
    lamaPidana: "9 Bulan",
    ekspirasiAkhir: "2026-12-05",
    kelurahan: "Duren Sawit",
    kecamatan: "Duren Sawit",
    kabupaten: "Jakarta Timur",
    keterangan: "Ikut pembinaan tambahan",
  },
  {
    id: "6",
    nama: "Fajar Hidayat",
    jenisKelamin: "L",
    type: "BKD",
    tindakPidana: "Penggelapan",
    program: "Konseling Ekonomi",
    lamaPidana: "2 Tahun",
    ekspirasiAkhir: "2028-01-15",
    kelurahan: "Menteng",
    kecamatan: "Menteng",
    kabupaten: "Jakarta Pusat",
    keterangan: "Perlu pengawasan ketat",
  },
  {
    id: "7",
    nama: "Gita Permata",
    jenisKelamin: "P",
    type: "BKA",
    tindakPidana: "Kekerasan",
    program: "Reintegrasi Sosial",
    lamaPidana: "5 Bulan",
    ekspirasiAkhir: "2026-07-30",
    kelurahan: "Kramat Jati",
    kecamatan: "Kramat Jati",
    kabupaten: "Jakarta Timur",
    keterangan: "Keluarga terlibat dalam pendampingan",
  },
];

export const dummyJobs: Job[] = [
  { id: "1", title: "Pembuatan Litmas Andi Pratama", description: "Penelitian kemasyarakatan untuk klien Andi Pratama terkait perkara narkotika", assignedTo: "3", assignedBy: "1", status: "completed", priority: "high", dueDate: "2026-02-15", completedAt: "2026-02-14", createdAt: "2026-02-01" },
  { id: "2", title: "Bimbingan Konseling Bambang", description: "Sesi konseling rutin untuk klien Bambang Susilo", assignedTo: "5", assignedBy: "1", status: "in_progress", priority: "medium", dueDate: "2026-02-28", createdAt: "2026-02-05" },
  { id: "3", title: "Laporan Evaluasi Bulanan", description: "Penyusunan laporan evaluasi kinerja bulanan", assignedTo: "4", assignedBy: "1", status: "pending", priority: "medium", dueDate: "2026-03-01", createdAt: "2026-02-10" },
  { id: "4", title: "Pendampingan Sidang Citra", description: "Pendampingan sidang untuk klien Citra Dewi", assignedTo: "3", assignedBy: "1", status: "completed", priority: "high", dueDate: "2026-02-20", completedAt: "2026-02-19", createdAt: "2026-02-08" },
  { id: "5", title: "Home Visit Klien Anak", description: "Kunjungan rumah untuk klien anak Dimas Aditya", assignedTo: "6", assignedBy: "1", status: "in_progress", priority: "high", dueDate: "2026-02-25", createdAt: "2026-02-12" },
  { id: "6", title: "Penyuluhan Hukum", description: "Pelaksanaan penyuluhan hukum ke masyarakat", assignedTo: "5", assignedBy: "1", status: "pending", priority: "low", dueDate: "2026-03-15", createdAt: "2026-02-15" },
  { id: "7", title: "Laporan Litmas Dimas", description: "Pembuatan litmas untuk klien anak Dimas", assignedTo: "6", assignedBy: "1", status: "pending", priority: "high", dueDate: "2026-02-18", createdAt: "2026-02-10" },
];

export const dummyActivityLogs: ActivityLog[] = [
  { id: "1", user: "Admin", action: "LOGIN", module: "AUTH", description: "Admin berhasil login", createdAt: "2026-02-24T08:00:00" },
  { id: "2", user: "Admin", action: "CREATE", module: "JOB", description: "Membuat job: Pembuatan Litmas Andi Pratama", createdAt: "2026-02-24T08:15:00" },
  { id: "3", user: "Admin", action: "CREATE", module: "BERITA", description: "Menambah berita: Kunjungan Kerja Kepala Kanwil", createdAt: "2026-02-23T10:00:00" },
  { id: "4", user: "Siti Rahayu", action: "UPDATE", module: "JOB", description: "Mengubah status job #1 ke completed", createdAt: "2026-02-22T14:30:00" },
  { id: "5", user: "Admin", action: "CREATE", module: "KLIEN", description: "Menambah klien: Andi Pratama", createdAt: "2026-02-21T09:00:00" },
  { id: "6", user: "Petugas Surat", action: "CREATE", module: "SURAT", description: "Membuat surat keluar: WP.6.PAS.26-PK.06.01-0001", createdAt: "2026-02-20T11:00:00" },
];

export const dummyBukuSurat: BukuSurat[] = [
  { id: "1", nama: "Perencanaan", kode: "PR" },
  { id: "2", nama: "Keuangan", kode: "KU" },
  { id: "3", nama: "Organisasi dan Tata Laksana", kode: "OT" },
  { id: "4", nama: "Sumber Daya Manusia", kode: "SDM" },
  { id: "5", nama: "Aparatur", kode: "SA" },
  { id: "6", nama: "Pengelolaan BMN", kode: "PB" },
  { id: "7", nama: "Umum", kode: "UM" },
  { id: "8", nama: "Pengawasan", kode: "PW" },
  { id: "9", nama: "Pemasyarakatan", kode: "PK" },
];

export const dummyKodeTipe: KodeTipe[] = [
  { id: "1", bukuId: "8", kode: "01.01", nama: "Kebijakan Pengawasan" },
  { id: "2", bukuId: "8", kode: "02.03", nama: "Laporan Evaluasi" },
  { id: "3", bukuId: "9", kode: "06.01", nama: "Bimbingan Klien Dewasa" },
  { id: "4", bukuId: "9", kode: "06.02", nama: "Bimbingan Klien Anak" },
  { id: "5", bukuId: "9", kode: "03.02", nama: "Pembinaan Teknis" },
  { id: "6", bukuId: "4", kode: "01.01", nama: "Mutasi Pegawai" },
  { id: "7", bukuId: "4", kode: "02.01", nama: "Kenaikan Pangkat" },
  { id: "8", bukuId: "2", kode: "01.01", nama: "Anggaran Rutin" },
  { id: "9", bukuId: "7", kode: "01.01", nama: "Surat Umum" },
  { id: "10", bukuId: "1", kode: "01.01", nama: "Rencana Kerja" },
];

export const dummySuratKeluar: SuratKeluar[] = [
  { id: "1", tanggal: "2026-02-20", nomorSurat: "WP.6.PAS.26-PK.06.01-0001", bukuId: "9", kodeTipe: "06.01", nomorUrut: "0001", alamatTujuan: "Pengadilan Negeri Baturaja", perihal: "Pengiriman Litmas", createdBy: "Petugas Surat", createdAt: "2026-02-20" },
  { id: "2", tanggal: "2026-02-18", nomorSurat: "WP.6.PAS.26-PW.01.01-0001", bukuId: "8", kodeTipe: "01.01", nomorUrut: "0001", alamatTujuan: "Kantor Wilayah Kemenkumham Sumsel", perihal: "Laporan Pengawasan Bulanan", createdBy: "Petugas Surat", createdAt: "2026-02-18" },
  { id: "3", tanggal: "2026-01-15", nomorSurat: "WP.6.PAS.26-UM.01.01-0001", bukuId: "7", kodeTipe: "01.01", nomorUrut: "0001", alamatTujuan: "Dinas Pendidikan OKU", perihal: "Permohonan Kerjasama", createdBy: "Petugas Surat", createdAt: "2026-01-15" },
  { id: "4", tanggal: "2025-12-10", nomorSurat: "WP.6.PAS.26-SDM.01.01-0001", bukuId: "4", kodeTipe: "01.01", nomorUrut: "0001", alamatTujuan: "BKD OKU", perihal: "Pengajuan Mutasi", createdBy: "Petugas Surat", createdAt: "2025-12-10" },
];

export const dummySuratMasuk: SuratMasuk[] = [
  { id: "1", tanggal: "2026-02-19", nomorSurat: "W6.PAS.26/100/II/2026", suratDari: "Pengadilan Negeri Baturaja", perihal: "Permintaan Litmas", bukuId: "9", createdAt: "2026-02-19" },
  { id: "2", tanggal: "2026-02-14", nomorSurat: "W6.KW/200/II/2026", suratDari: "Kanwil Kemenkumham Sumsel", perihal: "Undangan Rapat Koordinasi", bukuId: "7", createdAt: "2026-02-14" },
  { id: "3", tanggal: "2026-01-10", nomorSurat: "001/DP-OKU/I/2026", suratDari: "Dinas Pendidikan OKU", perihal: "Kerjasama Pembinaan", bukuId: "7", createdAt: "2026-01-10" },
  { id: "4", tanggal: "2025-11-20", nomorSurat: "W6.PAS.26/050/XI/2025", suratDari: "Lapas Kelas IIA Baturaja", perihal: "Koordinasi Pembimbingan", bukuId: "9", createdAt: "2025-11-20" },
];
