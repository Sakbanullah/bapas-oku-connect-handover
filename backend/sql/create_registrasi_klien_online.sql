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
  `kelurahan` VARCHAR(128) NOT NULL,
  `kecamatan` VARCHAR(128) NOT NULL,
  `kabupaten` VARCHAR(128) NOT NULL,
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
