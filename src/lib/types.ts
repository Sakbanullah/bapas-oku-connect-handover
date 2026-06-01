export type Role = "admin" | "operator" | "petugas_surat";

export interface User {
  id: string;
  name: string;
  username: string;
  password?: string;
  role: Role;
  photo?: string;
}

export interface Berita {
  id: string;
  judul: string;
  isi: string;
  gambar?: string;
  tanggal: string;
  createdBy?: string;
  likeCount?: number;
  shareCount?: number;
  viewCount?: number;
}

export interface Pegawai {
  id: string;
  nama: string;
  nip?: string;
  jabatan: string;
  foto?: string;
  kategori:
    | "Pejabat Struktural"
    | "Fungsional Umum"
    | "Pembimbing Kemasyarakatan";
  // these fields are added by frontend when working with uploaded ZIP
  zipFileName?: string;
  zipFileUrl?: string;
}

export interface Klien {
  id: string;
  nama: string;
  jenisKelamin: string;
  type: "BKD" | "BKA";
  sourceRegistrasiId?: number | null;
  acceptedBy?: string | null;
  acceptedAt?: string | null;
  email?: string;
  tanggalDiterima?: string;
  residivis?: string;
  tempatLahir?: string;
  tanggalLahir?: string;
  pendidikan?: string;
  pekerjaanSemula?: string;
  statusPerkawinan?: string;
  kewarganegaraan?: string;
  pekerjaanTerakhir?: string;
  tinggiBadan?: string;
  beratBadan?: string;
  agama?: string;
  nomorHpKlien?: string;
  namaAyah?: string;
  tanggalLahirAyah?: string;
  pekerjaanAyah?: string;
  tempatTinggalAyah?: string;
  namaIbu?: string;
  tanggalLahirIbu?: string;
  pekerjaanIbu?: string;
  tempatTinggalIbu?: string;
  namaPasangan?: string;
  tanggalLahirPasangan?: string;
  asalPasangan?: string;
  namaAnak?: string;
  nomorHpPenjamin?: string;
  nomorRegister?: string;
  nomorSk?: string;
  tanggalSk?: string;
  uptAsal?: string;
  masaPembimbingan?: string;
  tanggalPembimbinganAwal?: string;
  tanggalPembimbinganLanjutan?: string;
  tanggalPembimbinganAkhir?: string;
  perkara?: string;
  masaPidana?: string;
  tanggalDitahan?: string;
  duaPerTigaMp?: string;
  ekspirasi?: string;
  jenisLaporan?: string;
  namaPk?: string;
  fotoTampakDepan?: string | null;
  fotoTampakKanan?: string | null;
  fotoTampakKiri?: string | null;
  fotoCiriKhusus?: string | null;
  fotoCacatTubuh?: string | null;
  keteranganLain?: string;
  tindakPidana: string;
  program: string;
  lamaPidana: string;
  ekspirasiAkhir: string;
  alamatLengkap: string;
  keterangan: string;
  wajib_lapor_done?: number;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  assignedBy: string;
  status: "pending" | "in_progress" | "completed";
  priority: "low" | "medium" | "high";
  dueDate: string;
  completedAt?: string;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  module:
    | "JOB"
    | "BERITA"
    | "PEGAWAI"
    | "KLIEN"
    | "REGISTRASI"
    | "SURAT"
    | "AUTH"
    | "SURVEI"
    | "EXPORT";
  description: string;
  createdAt: string;
}

export interface SurveyCarouselItem {
  id: string;
  judul?: string;
  jenis?: string;
  gambar?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BukuSurat {
  id: string;
  nama: string;
  kode: string;
}

export interface KodeTipe {
  id: string;
  bukuId: string;
  kode: string;
  nama: string;
}

export interface SuratKeluar {
  id: string;
  tanggal: string;
  nomorSurat: string;
  bukuId: string;
  kodeTipe: string;
  nomorUrut: string;
  alamatTujuan: string;
  perihal: string;
  pdfFile?: string;
  createdBy: string;
  createdAt: string;
}

export interface SuratMasuk {
  id: string;
  tanggal: string;
  nomorSurat: string;
  suratDari: string;
  perihal: string;
  pdfFile?: string;
  createdAt: string;
}
