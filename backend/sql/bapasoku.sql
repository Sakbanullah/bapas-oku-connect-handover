-- Database: bapasoku

SET FOREIGN_KEY_CHECKS = 0;

-- Table structure for table `activity_logs`
DROP TABLE IF EXISTS `activity_logs`;
CREATE TABLE `activity_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_name` varchar(100) NOT NULL,
  `action` varchar(50) NOT NULL,
  `module` enum('BERITA','PEGAWAI','KLIEN','SURAT','AUTH') NOT NULL,
  `description` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `activity_logs`

-- Table structure for table `berita`
DROP TABLE IF EXISTS `berita`;
CREATE TABLE `berita` (
  `id` int NOT NULL AUTO_INCREMENT,
  `judul` varchar(255) NOT NULL,
  `isi` text NOT NULL,
  `tanggal` date NOT NULL,
  `gambar` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `like_count` int NOT NULL DEFAULT '0',
  `share_count` int NOT NULL DEFAULT '0',
  `view_count` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `berita`

lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebar
anlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur 

lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaran', '2026-02-22 17:00:00', 'uploads\a0415b07db929e8881c5e6ff7a789200', '2026-02-27 12:54:19', 7, 0, 0);

-- Table structure for table `bukusurat`
DROP TABLE IF EXISTS `bukusurat`;
CREATE TABLE `bukusurat` (
  `id` int NOT NULL AUTO_INCREMENT,
  `kode` varchar(10) NOT NULL,
  `nama` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `kode` (`kode`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `bukusurat`

-- Table structure for table `klien`
DROP TABLE IF EXISTS `klien`;
CREATE TABLE `klien` (
  `id` int NOT NULL AUTO_INCREMENT,
  `source_registrasi_id` int DEFAULT NULL,
  `accepted_by` varchar(255) DEFAULT NULL,
  `accepted_at` datetime DEFAULT NULL,
  `email` varchar(192) DEFAULT NULL,
  `tanggal_diterima` date DEFAULT NULL,
  `nama` varchar(150) NOT NULL,
  `residivis` enum('YA','TIDAK') DEFAULT 'TIDAK',
  `tempat_lahir` varchar(255) DEFAULT NULL,
  `tanggal_lahir` date DEFAULT NULL,
  `pendidikan` varchar(128) DEFAULT NULL,
  `pekerjaan_semula` varchar(255) DEFAULT NULL,
  `jenis_kelamin` varchar(30) DEFAULT NULL,
  `type` enum('BKD','BKA') NOT NULL,
  `agama` enum('ISLAM','KRISTEN_PROTESTAN','KATOLIK','HINDU','BUDHA') DEFAULT NULL,
  `tindak_pidana` varchar(255) DEFAULT NULL,
  `perkara` varchar(255) DEFAULT NULL,
  `program` varchar(255) DEFAULT NULL,
  `jenis_laporan` enum('ASIMILAI','ASMILIASI RUMAH','PB','CMB','CB') DEFAULT NULL,
  `lama_pidana` varchar(255) DEFAULT NULL,
  `masa_pidana` varchar(128) DEFAULT NULL,
  `tanggal_ditahan` date DEFAULT NULL,
  `dua_per_tiga_mp` varchar(64) DEFAULT NULL,
  `ekspirasi_akhir` date DEFAULT NULL,
  `ekspirasi` date DEFAULT NULL,
  `alamat_lengkap` text,
  `nomor_hp_klien` varchar(32) DEFAULT NULL,
  `nama_ayah` varchar(255) DEFAULT NULL,
  `nomor_hp_penjamin` varchar(32) DEFAULT NULL,
  `nomor_register` varchar(64) DEFAULT NULL,
  `nomor_sk` varchar(64) DEFAULT NULL,
  `tanggal_sk` date DEFAULT NULL,
  `upt_asal` enum('LAPAS KELAS II B MUARA DUA','LAPAS KELAS II B MARTAPURA','RUTAN KELAS II BATURAJA') DEFAULT NULL,
  `masa_pembimbingan` enum('AWAL','LANJUTAN','PENGAKHIRAN') DEFAULT NULL,
  `tanggal_pembimbingan_awal` date DEFAULT NULL,
  `tanggal_pembimbingan_lanjutan` date DEFAULT NULL,
  `tanggal_pembimbingan_akhir` date DEFAULT NULL,
  `nama_pk` varchar(255) DEFAULT NULL,
  `foto_tampak_depan` varchar(255) DEFAULT NULL,
  `foto_tampak_kanan` varchar(255) DEFAULT NULL,
  `foto_tampak_kiri` varchar(255) DEFAULT NULL,
  `foto_ciri_khusus` varchar(255) DEFAULT NULL,
  `foto_cacat_tubuh` varchar(255) DEFAULT NULL,
  `keterangan` text,
  `keterangan_lain` text,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `klien`

-- Table structure for table `pegawai`
DROP TABLE IF EXISTS `pegawai`;
CREATE TABLE `pegawai` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` varchar(255) NOT NULL,
  `nip` varchar(100) DEFAULT NULL,
  `jabatan` varchar(255) NOT NULL,
  `kategori` varchar(255) NOT NULL,
  `foto` varchar(500) DEFAULT NULL,
  `zip_file_name` varchar(255) DEFAULT NULL,
  `zip_file_path` varchar(500) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `pegawai`

-- Table structure for table `surat_keluar`
DROP TABLE IF EXISTS `surat_keluar`;
CREATE TABLE `surat_keluar` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tanggal` date NOT NULL,
  `nomor_surat` varchar(255) NOT NULL,
  `buku_id` int NOT NULL,
  `kode_tipe` varchar(10) NOT NULL,
  `nomor_urut` varchar(10) NOT NULL,
  `alamat_tujuan` varchar(255) NOT NULL,
  `perihal` varchar(255) NOT NULL,
  `file_name` varchar(255) DEFAULT NULL,
  `file_path` varchar(500) DEFAULT NULL,
  `file_url` varchar(255) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `created_by` varchar(100) NOT NULL DEFAULT 'Petugas Surat',
  PRIMARY KEY (`id`),
  KEY `idx_buku_id` (`buku_id`),
  KEY `idx_kode_tipe` (`kode_tipe`),
  KEY `idx_nomor_surat` (`nomor_surat`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `surat_keluar`

-- Table structure for table `surat_masuk`
DROP TABLE IF EXISTS `surat_masuk`;
CREATE TABLE `surat_masuk` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tanggal` date NOT NULL,
  `nomor_surat` varchar(255) NOT NULL,
  `surat_dari` varchar(255) NOT NULL,
  `perihal` text NOT NULL,
  `file_name` varchar(255) DEFAULT NULL,
  `file_path` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `surat_masuk`

-- Table structure for table `tipe_surat`
DROP TABLE IF EXISTS `tipe_surat`;
CREATE TABLE `tipe_surat` (
  `id` int NOT NULL AUTO_INCREMENT,
  `buku_kode` varchar(10) NOT NULL,
  `kode` varchar(20) NOT NULL,
  `nama` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_kode_per_buku` (`buku_kode`,`kode`),
  CONSTRAINT `fk_tipe_buku` FOREIGN KEY (`buku_kode`) REFERENCES `bukusurat` (`kode`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=227 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `tipe_surat`

-- Table structure for table `users`
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` varchar(100) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','operator','petugas_surat') NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `refresh_token` varchar(500) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `users`

SET FOREIGN_KEY_CHECKS = 1;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `buku_tamu`;
CREATE TABLE `buku_tamu` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nama_lengkap` VARCHAR(255) NOT NULL,
  `alamat` TEXT NOT NULL,
  `keperluan` ENUM(
    'Registrasi Klien Bebas',
    'Wajib Lapor',
    'Konsultasi Litmas (Penjamin)',
    'Lainnya'
  ) NOT NULL,
  `keperluan_lainnya` VARCHAR(255) DEFAULT NULL,
  `program` ENUM('PB', 'CB', 'CMB', 'PiB', 'AKOT', 'Lainnya') NOT NULL,
  `program_lainnya` VARCHAR(255) DEFAULT NULL,
  `nama_petugas` VARCHAR(255) NOT NULL,
  `no_handphone` VARCHAR(32) NOT NULL,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- Migration: Tambah tabel arsip registrasi klien yang diterima

SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS `registrasi_klien_diterima` (
  `archive_id` INT NOT NULL AUTO_INCREMENT,
  `registrasi_online_id` INT NOT NULL,
  `klien_id` INT DEFAULT NULL,
  `accepted_by` VARCHAR(255) DEFAULT NULL,
  `accepted_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `email` VARCHAR(192) NOT NULL,
  `tanggal_diterima` DATE NOT NULL,
  `nama_lengkap` VARCHAR(255) NOT NULL,
  `residivis` ENUM('YA','TIDAK') NOT NULL DEFAULT 'TIDAK',
  `tempat_lahir` VARCHAR(255) NOT NULL,
  `tanggal_lahir` DATE NOT NULL,
  `pendidikan` VARCHAR(128) NOT NULL,
  `pekerjaan_semula` VARCHAR(255) NOT NULL,
  `kategori_klien` ENUM('DEWASA','ANAK') NOT NULL,
  `jenis_kelamin` ENUM('LAKI-LAKI','PEREMPUAN','LAINNYA') NOT NULL,
  `agama` ENUM('ISLAM','KRISTEN_PROTESTAN','KATOLIK','HINDU','BUDHA') NOT NULL,
  `alamat_lengkap` TEXT NOT NULL,
  `nomor_hp_klien` VARCHAR(32) NOT NULL,
  `nama_ayah` VARCHAR(255) NOT NULL,
  `nomor_hp_penjamin` VARCHAR(32) NOT NULL,
  `nomor_register` VARCHAR(64) DEFAULT NULL,
  `nomor_sk` VARCHAR(64) DEFAULT NULL,
  `tanggal_sk` DATE DEFAULT NULL,
  `upt_asal` ENUM('LAPAS KELAS II B MUARA DUA','LAPAS KELAS II B MARTAPURA','RUTAN KELAS II BATURAJA') NOT NULL,
  `masa_pembimbingan` ENUM('AWAL','LANJUTAN','PENGAKHIRAN') NOT NULL,
  `tanggal_pembimbingan_awal` DATE DEFAULT NULL,
  `tanggal_pembimbingan_lanjutan` DATE DEFAULT NULL,
  `tanggal_pembimbingan_akhir` DATE DEFAULT NULL,
  `perkara` VARCHAR(255) NOT NULL,
  `masa_pidana` VARCHAR(128) NOT NULL,
  `tanggal_ditahan` DATE NOT NULL,
  `dua_per_tiga_mp` VARCHAR(64) NOT NULL,
  `ekspirasi` DATE NOT NULL,
  `jenis_laporan` ENUM('ASIMILAI','ASMILIASI RUMAH','PB','CMB','CB') NOT NULL,
  `nama_pk` VARCHAR(255) NOT NULL,
  `foto_tampak_depan` VARCHAR(255) DEFAULT NULL,
  `foto_tampak_kanan` VARCHAR(255) DEFAULT NULL,
  `foto_tampak_kiri` VARCHAR(255) DEFAULT NULL,
  `foto_ciri_khusus` VARCHAR(255) DEFAULT NULL,
  `foto_cacat_tubuh` VARCHAR(255) DEFAULT NULL,
  `keterangan_lain` TEXT,
  `source_created_at` DATETIME DEFAULT NULL,
  `source_updated_at` DATETIME DEFAULT NULL,
  PRIMARY KEY (`archive_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

SET FOREIGN_KEY_CHECKS = 1;


-- Migration: Tambah tabel registrasi klien online

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `registrasi_klien_online`;
CREATE TABLE `registrasi_klien_online` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(192) NOT NULL,
  `tanggal_diterima` DATE NOT NULL,
  `nama_lengkap` VARCHAR(255) NOT NULL,
  `residivis` ENUM('YA','TIDAK') NOT NULL DEFAULT 'TIDAK',
  `tempat_lahir` VARCHAR(255) NOT NULL,
  `tanggal_lahir` DATE NOT NULL,
  `pendidikan` VARCHAR(128) NOT NULL,
  `pekerjaan_semula` VARCHAR(255) NOT NULL,
  `kategori_klien` ENUM('DEWASA','ANAK') NOT NULL,
  `jenis_kelamin` ENUM('LAKI-LAKI','PEREMPUAN','LAINNYA') NOT NULL,
  `agama` ENUM('ISLAM','KRISTEN_PROTESTAN','KATOLIK','HINDU','BUDHA') NOT NULL,
  `alamat_lengkap` TEXT NOT NULL,
  `nomor_hp_klien` VARCHAR(32) NOT NULL,
  `nama_ayah` VARCHAR(255) NOT NULL,
  `nomor_hp_penjamin` VARCHAR(32) NOT NULL,
  `nomor_register` VARCHAR(64),
  `nomor_sk` VARCHAR(64),
  `tanggal_sk` DATE,
  `upt_asal` ENUM('LAPAS KELAS II B MUARA DUA','LAPAS KELAS II B MARTAPURA','RUTAN KELAS II BATURAJA') NOT NULL,
  `masa_pembimbingan` ENUM('AWAL','LANJUTAN','PENGAKHIRAN') NOT NULL,
  `tanggal_pembimbingan_awal` DATE,
  `tanggal_pembimbingan_lanjutan` DATE,
  `tanggal_pembimbingan_akhir` DATE,
  `perkara` VARCHAR(255) NOT NULL,
  `masa_pidana` VARCHAR(128) NOT NULL,
  `tanggal_ditahan` DATE NOT NULL,
  `dua_per_tiga_mp` VARCHAR(64) NOT NULL,
  `ekspirasi` DATE NOT NULL,
  `jenis_laporan` ENUM('ASIMILAI','ASMILIASI RUMAH','PB','CMB','CB') NOT NULL,
  `nama_pk` VARCHAR(255) NOT NULL,
  `foto_tampak_depan` VARCHAR(255),
  `foto_tampak_kanan` VARCHAR(255),
  `foto_tampak_kiri` VARCHAR(255),
  `foto_ciri_khusus` VARCHAR(255),
  `foto_cacat_tubuh` VARCHAR(255),
  `keterangan_lain` TEXT,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

SET FOREIGN_KEY_CHECKS = 1;
