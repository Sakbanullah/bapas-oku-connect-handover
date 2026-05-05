-- Database: bapasoku

SET FOREIGN_KEY_CHECKS = 0;

-- Table structure for table `activity_logs`
DROP TABLE IF EXISTS `activity_logs`;
CREATE TABLE `activity_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_name` varchar(100) NOT NULL,
  `action` varchar(50) NOT NULL,
  `module` enum('JOB','BERITA','PEGAWAI','KLIEN','SURAT','AUTH') NOT NULL,
  `description` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `activity_logs`
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (1, 'Petugas Surat', 'LOGIN', 'AUTH', 'Petugas Surat berhasil login', '2026-02-27 04:32:40');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (2, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-27 04:33:11');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (3, 'Operator Landing', 'LOGIN', 'AUTH', 'Operator Landing berhasil login', '2026-02-27 12:53:13');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (4, 'Operator Landing', 'LOGIN', 'AUTH', 'Operator Landing berhasil login', '2026-02-27 12:55:54');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (5, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-27 13:43:59');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (6, 'Operator Landing', 'LOGIN', 'AUTH', 'Operator Landing berhasil login', '2026-02-27 13:56:51');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (7, 'System', 'UPDATE', 'BERITA', 'Memperbarui berita #5 (ufufueee)', '2026-02-27 13:57:00');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (8, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-27 13:57:05');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (9, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 07:49:50');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (10, 'System', 'UPDATE', 'PEGAWAI', 'Memperbarui pegawai #3 (dikiii)', '2026-02-28 07:51:09');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (11, 'System', 'UPDATE', 'PEGAWAI', 'Memperbarui pegawai #2 (HAIKAL TIRTA ALBANNA)', '2026-02-28 07:57:51');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (12, 'System', 'UPDATE', 'PEGAWAI', 'Memperbarui pegawai #2 (HAIKAL TIRTA ALBANNA)', '2026-02-28 07:59:09');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (13, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 08:59:04');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (14, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 09:02:11');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (15, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 09:02:31');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (16, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 09:09:18');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (17, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 09:09:40');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (18, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 09:10:00');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (19, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 09:10:56');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (20, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 09:15:44');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (21, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 09:16:30');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (22, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 09:32:04');
INSERT INTO `activity_logs` (`id`, `user_name`, `action`, `module`, `description`, `created_at`) VALUES (23, 'Administrator', 'LOGIN', 'AUTH', 'Administrator berhasil login', '2026-02-28 09:32:36');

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
INSERT INTO `berita` (`id`, `judul`, `isi`, `tanggal`, `gambar`, `created_at`, `like_count`, `share_count`, `view_count`) VALUES (1, 'testttt', 'dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd dpqwdqwpodqwp  dkqwodkqowpkd ', '2026-02-23 17:00:00', 'uploads\c145155c4578a981293183bc4101a129', '2026-02-27 04:17:57', 12, 0, 0);
INSERT INTO `berita` (`id`, `judul`, `isi`, `tanggal`, `gambar`, `created_at`, `like_count`, `share_count`, `view_count`) VALUES (3, 'libur lebaran', 'libur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur 

lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebar
anlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur 

lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaranlibur lebaran', '2026-02-22 17:00:00', 'uploads\a0415b07db929e8881c5e6ff7a789200', '2026-02-27 12:54:19', 7, 0, 0);
INSERT INTO `berita` (`id`, `judul`, `isi`, `tanggal`, `gambar`, `created_at`, `like_count`, `share_count`, `view_count`) VALUES (4, 'u5u5', 'u65u', '2026-02-12 17:00:00', 'uploads\7aeae53d3a2848a10c22048d4312eba4', '2026-02-27 13:43:20', 0, 1, 0);
INSERT INTO `berita` (`id`, `judul`, `isi`, `tanggal`, `gambar`, `created_at`, `like_count`, `share_count`, `view_count`) VALUES (5, 'ufufueee', '56u', '2026-02-26 17:00:00', 'uploads\5b6591c768498003bfddfe62f2756b5f', '2026-02-27 13:43:52', 0, 0, 0);
INSERT INTO `berita` (`id`, `judul`, `isi`, `tanggal`, `gambar`, `created_at`, `like_count`, `share_count`, `view_count`) VALUES (6, 'yh4werhye', 'ue5etuet', '2026-02-26 17:00:00', 'uploads\0743f72fd0a1acf111f33fb0718d3e17', '2026-02-27 13:44:41', 0, 0, 0);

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
INSERT INTO `bukusurat` (`id`, `kode`, `nama`) VALUES (7, 'PR', 'PERENCANAAN');
INSERT INTO `bukusurat` (`id`, `kode`, `nama`) VALUES (8, 'KU', 'KEUANGAN');
INSERT INTO `bukusurat` (`id`, `kode`, `nama`) VALUES (9, 'PK', ' PEMASYARAKATAN');
INSERT INTO `bukusurat` (`id`, `kode`, `nama`) VALUES (10, 'PW', 'PENGAWASAN');
INSERT INTO `bukusurat` (`id`, `kode`, `nama`) VALUES (11, 'UM', 'UMUM');
INSERT INTO `bukusurat` (`id`, `kode`, `nama`) VALUES (12, 'PB', 'PENGELOLAAN BARANG MILIK NEGARA');
INSERT INTO `bukusurat` (`id`, `kode`, `nama`) VALUES (13, 'SA', 'SUMBER DAYA MANUSIA APARATUR');
INSERT INTO `bukusurat` (`id`, `kode`, `nama`) VALUES (14, 'OT', 'ORGANISASI DAN TATA LAKSANA');

-- Table structure for table `job_monitoring`
DROP TABLE IF EXISTS `job_monitoring`;
CREATE TABLE `job_monitoring` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `description` text,
  `assigned_to` bigint unsigned NOT NULL,
  `assigned_by` bigint unsigned DEFAULT NULL,
  `status` enum('pending','in_progress','completed') NOT NULL DEFAULT 'pending',
  `priority` enum('low','medium','high') NOT NULL DEFAULT 'medium',
  `due_date` date NOT NULL,
  `completed_at` datetime DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_job_monitoring_assigned_to` (`assigned_to`),
  KEY `idx_job_monitoring_status` (`status`),
  KEY `idx_job_monitoring_due_date` (`due_date`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Dumping data for table `job_monitoring`
INSERT INTO `job_monitoring` (`id`, `title`, `description`, `assigned_to`, `assigned_by`, `status`, `priority`, `due_date`, `completed_at`, `created_at`) VALUES (2, 'test1', 'test1', 3, 1, 'completed', 'medium', '2026-02-26 17:00:00', '2026-02-27 12:49:00', '2026-02-27 12:48:28');
INSERT INTO `job_monitoring` (`id`, `title`, `description`, `assigned_to`, `assigned_by`, `status`, `priority`, `due_date`, `completed_at`, `created_at`) VALUES (3, 'test2', 'test2', 3, 1, 'in_progress', 'low', '2026-02-27 17:00:00', NULL, '2026-02-27 12:48:40');
INSERT INTO `job_monitoring` (`id`, `title`, `description`, `assigned_to`, `assigned_by`, `status`, `priority`, `due_date`, `completed_at`, `created_at`) VALUES (4, 'test3', 'test3', 3, 1, 'pending', 'high', '2026-02-28 17:00:00', NULL, '2026-02-27 12:48:55');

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
  `kelurahan` varchar(255) DEFAULT NULL,
  `kecamatan` varchar(255) DEFAULT NULL,
  `kabupaten` varchar(255) DEFAULT NULL,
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
INSERT INTO `klien` (`id`, `nama`, `jenis_kelamin`, `type`, `tindak_pidana`, `program`, `lama_pidana`, `ekspirasi_akhir`, `kelurahan`, `kecamatan`, `kabupaten`, `keterangan`, `created_at`) VALUES (1, 'dayat', 'L', 'BKD', 'Pencurian', 'PK Bimbingan Pengawasan', '1 Tahun 6 Bulan', '2027-08-15', 'Cikini', 'Menteng', 'Jakarta Pusat', 'Sedang dalam pengawasan', '2026-02-27 03:17:38');
INSERT INTO `klien` (`id`, `nama`, `jenis_kelamin`, `type`, `tindak_pidana`, `program`, `lama_pidana`, `ekspirasi_akhir`, `kelurahan`, `kecamatan`, `kabupaten`, `keterangan`, `created_at`) VALUES (2, 'dennyyy', 'P', 'BKA', 'Perusakan', 'Rehabilitasi Anak', '6 Bulan', '2026-11-20', 'Bojong', 'Tajurhalang', 'Bogor', 'Perlu laporan keluarga', '2026-02-27 03:38:19');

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
INSERT INTO `pegawai` (`id`, `nama`, `nip`, `jabatan`, `kategori`, `foto`, `zip_file_name`, `zip_file_path`, `created_at`, `updated_at`) VALUES (2, 'HAIKAL TIRTA ALBANNA', '198901012015011001', 'KEPALA', 'Pejabat Struktural', 'uploads\f4127c414a70eb94f0f45c964f3a5eb1', 'PKS BAPAS dengan Pertukangan Kayu Satria Jaya (2).zip', 'uploads\a05d6361bd2fbe7afee27bfd9c7285c8', '2026-02-26 03:01:58', '2026-02-28 08:04:56');
INSERT INTO `pegawai` (`id`, `nama`, `nip`, `jabatan`, `kategori`, `foto`, `zip_file_name`, `zip_file_path`, `created_at`, `updated_at`) VALUES (3, 'dikiii', '199203152018021002', 'diki', 'Pembimbing Kemasyarakatan', 'uploads\5d2d77efde2332f09c2228590a1d8593', 'PKS BAPAS dengan Pertukangan Kayu Satria Jaya (2).zip', 'uploads\cc88de93d4198901bcb746b1499151fb', '2026-02-26 03:08:07', '2026-02-28 08:04:56');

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
INSERT INTO `surat_keluar` (`id`, `tanggal`, `nomor_surat`, `buku_id`, `kode_tipe`, `nomor_urut`, `alamat_tujuan`, `perihal`, `file_name`, `file_path`, `file_url`, `created_at`, `created_by`) VALUES (8, '2026-02-25 17:00:00', 'WP.6.PAS.26-PK.06.01-0047', 9, '06.01', '0047', 'RUTAN', 'ST', 'ST Baturaja Wahyu Anugrah Adi Wijaya.pdf', NULL, NULL, '2026-02-26 02:02:30', 'system');
INSERT INTO `surat_keluar` (`id`, `tanggal`, `nomor_surat`, `buku_id`, `kode_tipe`, `nomor_urut`, `alamat_tujuan`, `perihal`, `file_name`, `file_path`, `file_url`, `created_at`, `created_by`) VALUES (9, '2026-02-25 17:00:00', 'WP.6.PAS.26-UM.04.03-0001', 11, '04.03', '0001', 'bapasas', 'ba[assa', 'Doc1.pdf', NULL, NULL, '2026-02-27 04:33:05', 'system');
INSERT INTO `surat_keluar` (`id`, `tanggal`, `nomor_surat`, `buku_id`, `kode_tipe`, `nomor_urut`, `alamat_tujuan`, `perihal`, `file_name`, `file_path`, `file_url`, `created_at`, `created_by`) VALUES (10, '2026-02-25 17:00:00', 'WP.6.PAS.26-UM.07.01-0002', 11, '07.01', '0002', 'greg', 'g34', NULL, NULL, NULL, '2026-02-27 13:47:47', 'system');
INSERT INTO `surat_keluar` (`id`, `tanggal`, `nomor_surat`, `buku_id`, `kode_tipe`, `nomor_urut`, `alamat_tujuan`, `perihal`, `file_name`, `file_path`, `file_url`, `created_at`, `created_by`) VALUES (11, '2026-02-26 17:00:00', 'WP.6.PAS.26-UM.05.06-0003', 11, '05.06', '0003', 'hery', 'yer', NULL, NULL, NULL, '2026-02-27 13:51:27', 'system');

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
INSERT INTO `surat_masuk` (`id`, `tanggal`, `nomor_surat`, `surat_dari`, `perihal`, `file_name`, `file_path`) VALUES (5, '2026-02-25 17:00:00', ' WP.6.PAS.26-PK.06-01-0048', 'BAPAS', 'ST', 'organized.pdf', 'uploads\75e8e8c8f6ee1742bae3091a943daaae');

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
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (12, 'PR', '01.01', 'Rencana Strategis', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (13, 'PR', '01.02', 'Trilateral Meeting', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (14, 'PR', '01.03', 'Rencana Kerja', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (15, 'PR', '01.04', 'Rencana Kerja dan Anggaran', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (16, 'PR', '02.01', 'Unit Utama', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (17, 'PR', '02.02', 'Kantor Wilayah', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (18, 'PR', '03', 'Laporan Akuntabilitas Kinerja Instansi Pemerintah (LAKIP)', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (19, 'PR', '04.01', 'Laporan Tetap', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (20, 'PR', '04.02', 'Laporan Insidentil', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (21, 'PR', '05.01', 'Dengan Dewan Perwakilan Rakyat (DPR)', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (22, 'PR', '05.02', 'Tingkat Kementerian', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (23, 'PR', '05.03', 'Tingkat Unit Utama (Rapat Kerja Teknis)', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (24, 'PR', '05.04', 'Tingkat Kantor Wilayah', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (25, 'PR', '05.05', 'Rapat Pimpinan dan Rapat Staf', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (26, 'PR', '06.01', 'Sidang Kabinet Terbatas', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (27, 'PR', '06.02', 'Sidang Kabinet Paripurna', '2026-02-26 01:50:17');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (28, 'KU', '01.01', 'Pedoman, Petunjuk, dan Administrasi Pelaksanaan Anggaran', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (29, 'KU', '01.02', 'Daftar Isian Pelaksanaan Anggaran (DIPA)', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (30, 'KU', '01.03', 'Penerimaan Negara Bukan Pajak (PNBP)', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (31, 'KU', '02.01', 'Pedoman dan Petunjuk Administrasi Keuangan', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (32, 'KU', '02.02', 'Penatausahaan Hibah', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (33, 'KU', '02.03', 'Pejabat Perbendaharaan Negara', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (34, 'KU', '02.04', 'Penyelesaian Kerugian Negara', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (35, 'KU', '02.05', 'Penatausahaan Rekening Pemerintah', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (36, 'KU', '03.01', 'Dokumen Pertanggungjawaban Belanja', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (37, 'KU', '03.02', 'Buku Kas Umum dan Buku Pembantu', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (38, 'KU', '03.03', 'Laporan Pertanggungjawaban (LPJ) Bendahara Pengeluaran', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (39, 'KU', '03.04', 'LPJ Bendahara Penerimaan', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (40, 'KU', '03.05', 'Penerimaan Negara Pajak', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (41, 'KU', '04.01', 'Laporan Keuangan', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (42, 'KU', '04.02', 'Rekonsiliasi dan Data Laporan Keuangan', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (43, 'KU', '04.03', 'Penyelesaian Tindak Lanjut Temuan Hasil Pemeriksaan BPK dan Inspektorat Jenderal', '2026-02-26 01:51:42');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (44, 'OT', '01.01', 'Organisasi dan Tata Kerja Kementerian', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (45, 'OT', '01.02', 'Organisasi dan Tata Kerja Kantor Wilayah', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (46, 'OT', '01.03', 'Organisasi dan Tata Kerja Unit Pelaksana Teknis (UPT)', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (47, 'OT', '01.04', 'Evaluasi Kelembagaan', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (48, 'OT', '02.01', 'Standarisasi Sarana Kerja', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (49, 'OT', '02.02', 'Sistem, Prosedur dan Metode Kerja', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (50, 'OT', '02.03', 'Analisa dan Uraian Jabatan', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (51, 'OT', '03.01', 'Penilaian Mandiri Pelaksanaan Reformasi Birokrasi (PMPRB)', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (52, 'OT', '03.02', 'Zona Integritas (ZI)', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (53, 'OT', '03.03', 'Evaluasi Reformasi Birokrasi', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (54, 'OT', '04', 'Instruksi Menteri', '2026-02-26 01:52:09');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (55, 'SA', '01.01', 'Inventarisasi Jabatan/Peta Jabatan', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (56, 'SA', '01.02', 'Evaluasi Jabatan', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (57, 'SA', '01.03', 'Usulan Formasi', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (58, 'SA', '01.04', 'Alokasi Formasi', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (59, 'SA', '02.01', 'Proses Penerimaan SDM Aparatur', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (60, 'SA', '02.02', 'Berkas Lamaran Yang Tidak Diterima', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (61, 'SA', '02.03', 'Surat Keputusan Calon Pegawai Negeri Sipil (CPNS)/Pegawai Negeri Sipil (PNS) Kolektif', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (62, 'SA', '02.04', 'Penerimaan SDM Aparatur dari Politeknik Ilmu Pemasyarakatan dan Politeknik Imigrasi', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (63, 'SA', '02.05', 'Ujian Dinas dan Ujian Penyesuaian Ijazah', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (64, 'SA', '03.01', 'Pengangkatan CPNS', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (65, 'SA', '03.02', 'Pengangkatan PNS', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (66, 'SA', '03.03', 'Pengangkatan Jabatan Struktural', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (67, 'SA', '03.04', 'Pengangkatan Jabatan Fungsional', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (68, 'SA', '04.01', 'Alih Tugas/Diperbantukan/Dipekerjakan/Pelaksana', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (69, 'SA', '04.02', 'Pelaksana Harian/Pelaksana Tugas', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (70, 'SA', '04.03', 'Pencantuman Gelar Akademik', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (71, 'SA', '04.04', 'Kenaikan Gaji Berkala (KGB)', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (72, 'SA', '04.05', 'Kenaikan Pangkat (KP)/Golongan', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (73, 'SA', '04.06', 'Peninjauan Masa Kerja', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (74, 'SA', '04.07', 'Berkas Badan Pertimbangan Jabatan dan Kepangkatan (Baperjakat)', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (75, 'SA', '04.08', 'Pengaktifan Kembali dari Cuti Luar Tanggungan Negara (CTLN) dan Hukuman Disiplin', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (76, 'SA', '05.01', 'Penilaian Prestasi Kerja Pegawai (PPKP)', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (77, 'SA', '05.02', 'Pembinaan Disiplin dan Kode Etik', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (78, 'SA', '05.03', 'Pemberian Penghargaan dan Tanda Jasa', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (79, 'SA', '06.01', 'Pengembangan Kompetensi Jabatan Pimpinan Tinggi dan Administrasi', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (80, 'SA', '06.02', 'Pengembangan Kompetensi Fungsional', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (81, 'SA', '06.03', 'Pengiriman Peserta Diklat', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (82, 'SA', '06.04', 'Bea Siswa', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (83, 'SA', '07.01', 'Tingkat Ringan (Pernyataan Tidak Puas, Teguran Lisan, Teguran Tertulis)', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (84, 'SA', '07.02', 'Tingkat Sedang (Penundaan KGB, KP dan Penurunan Gaji)', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (85, 'SA', '07.03', 'Tingkat Berat (Penurunan Pangkat, Pembebasan Jabatan, Pemberhentian Dengan Hormat/Tidak Dengan Hormat)', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (86, 'SA', '08.01', 'Data SDM Aparatur', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (87, 'SA', '08.02', 'Identitas Pegawai (Kartu Pegawai, Kartu Suami, Kartu Istri)', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (88, 'SA', '08.03', 'Izin Kepegawaian (Izin Belajar, Tugas Belajar Dalam Negeri dan Luar Negeri)', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (89, 'SA', '08.04', 'Keanggotaan SDM Aparatur Dalam Organisasi Sosial', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (90, 'SA', '08.05', 'Daftar Hadir/Absensi SDM Aparatur', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (91, 'SA', '09.01', 'Kesehatan', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (92, 'SA', '09.02', 'Perumahan (Tabungan Perumahan (TAPERUM), Biaya Uang Muka)', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (93, 'SA', '09.03', 'Tabungan dan Asuransi Pegawai Negeri (TASPEN)', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (94, 'SA', '09.04', 'Cuti', '2026-02-26 01:53:03');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (95, 'PB', '01.01', 'Usulan Rencana Kebutuhan BMN', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (96, 'PB', '01.02', 'Rencana Kebutuhan BMN Kementerian', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (97, 'PB', '01.03', 'Hasil Analisis Kebutuhan BMN', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (98, 'PB', '01.04', 'Rencana Kebutuhan Aset Berwujud', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (99, 'PB', '01.05', 'Rencana Kebutuhan Aset Tak Berwujud', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (100, 'PB', '02.01', 'Pengelolaan Pengadaan Barang/Jasa', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (101, 'PB', '02.02', 'Pengelolaan Layanan Pengadaan Secara Elektronik dan Data Informasi Pengadaan Barang/Jasa', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (102, 'PB', '02.03', 'Pembinaan, Bimbingan, Pendampingan, dan Konsultasi Teknis Pengadaan Barang/Jasa', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (103, 'PB', '02.04', 'Tindak Lanjut Hasil Pemeriksaan', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (104, 'PB', '02.05', 'Laporan Pengadaan Barang/Jasa', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (105, 'PB', '02.06', 'Telaahan Permasalahan Pengadaan Barang/Jasa', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (106, 'PB', '02.07', 'Unit Kerja Pengadaan Barang dan Jasa (UKPBJ)', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (107, 'PB', '02.08', 'Pendistribusian Barang Milik Negara', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (108, 'PB', '03.01', 'Penggunaan Barang Milik Negara (BMN)', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (109, 'PB', '03.02', 'Pemanfaatan Barang Milik Negara', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (110, 'PB', '03.03', 'Pengamanan dan Pemeliharaan', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (111, 'PB', '03.04', 'Rumah Negara', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (112, 'PB', '04.01', 'Pencatatan Barang Milik Negara', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (113, 'PB', '04.02', 'Inventarisasi', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (114, 'PB', '04.03', 'Opname Fisik', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (115, 'PB', '04.04', 'Rekonsiliasi Data Barang Milik Negara', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (116, 'PB', '04.05', 'Pengawasan dan Pengendalian BMN', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (117, 'PB', '04.06', 'Laporan Barang Milik Negara', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (118, 'PB', '05.01', 'Penjualan', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (119, 'PB', '05.02', 'Tukar Menukar', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (120, 'PB', '05.03', 'Hibah', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (121, 'PB', '05.04', 'Pemusnahan', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (122, 'PB', '05.05', 'Penghapusan', '2026-02-26 01:53:54');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (123, 'UM', '01.01', 'Persuratan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (124, 'UM', '01.02', 'Ucapan Terima Kasih/Ucapan Selamat', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (125, 'UM', '02.01', 'Pemindahan Arsip', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (126, 'UM', '02.02', 'Pemusnahan Arsip', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (127, 'UM', '02.03', 'Penyerahan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (128, 'UM', '02.04', 'Pembinaan Kearsipan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (129, 'UM', '02.05', 'Pengawasan Kearsipan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (130, 'UM', '02.06', 'Monitoring dan Evaluasi', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (131, 'UM', '03.01', 'Penggunaan Ruang dan Peralatan Kantor', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (132, 'UM', '03.02', 'Penggunaan dan Penghunian Rumah Negara', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (133, 'UM', '03.03', 'Penggunaan dan Pemeliharaan Kendaraan Dinas', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (134, 'UM', '03.04', 'Penggunaan dan Pemeliharaan Barang Elektronik serta Mesin', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (135, 'UM', '03.05', 'Pemeliharaan Gedung dan Bangunan serta Area Kantor', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (136, 'UM', '03.06', 'Pemeliharaan Alat Kesehatan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (137, 'UM', '03.07', 'Perjalanan Dinas (Dalam Negeri/Luar Negeri)', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (138, 'UM', '03.08', 'Penghematan Energi dan Air', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (139, 'UM', '04.01', 'Penyelenggaraan Upacara', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (140, 'UM', '04.02', 'Pelayanan Tamu, Acara Kedinasan, Jamuan dan Ramah Tamah', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (141, 'UM', '04.03', 'Daftar Nama Pejabat dan Alamat', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (142, 'UM', '05.01', 'Pengamanan Personil (VVIP/VIP)', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (143, 'UM', '05.02', 'Pengamanan Lingkungan, Fisik dan Instalasi', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (144, 'UM', '05.03', 'Pengamanan Dokumen dan Informasi Rahasia', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (145, 'UM', '05.04', 'Laporan Keamanan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (146, 'UM', '05.05', 'Laporan Kejadian', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (147, 'UM', '05.06', 'Bantuan Pengamanan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (148, 'UM', '06.01', 'Layanan Keagamaan dan Sosial', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (149, 'UM', '06.02', 'Layanan Kesehatan Jasmani', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (150, 'UM', '06.03', 'Pelayanan Kesehatan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (151, 'UM', '07.01', 'Akuisisi', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (152, 'UM', '07.02', 'Pengolahan Bahan Pustaka', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (153, 'UM', '07.03', 'Pangkalan Data Koleksi', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (154, 'UM', '07.04', 'Layanan Perpustakaan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (155, 'UM', '07.05', 'Preservasi Bahan Pustaka', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (156, 'UM', '07.06', 'Pengembangan Perpustakaan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (157, 'UM', '07.07', 'Pendidikan dan Pelatihan Perpustakaan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (158, 'UM', '07.08', 'Tenaga Perpustakaan', '2026-02-26 01:54:55');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (159, 'PW', '01.01', 'Kebijakan Pengawasan', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (160, 'PW', '01.02', 'Perjanjian Kinerja', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (161, 'PW', '01.03', 'Program Kerja Pengawasan Tahunan (PKPT)', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (162, 'PW', '01.04', 'Program Kerja Administrasi Umum (PKAU)', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (163, 'PW', '01.05', 'Rapat Koordinasi Pengawasan (RAKORWAS)', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (164, 'PW', '01.06', 'Ikhtisar Hasil Pengawasan', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (165, 'PW', '02.01', 'Audit Kinerja & Informasi, Reviu dan Evaluasi', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (166, 'PW', '02.02', 'Audit Tujuan Tertentu/Khusus', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (167, 'PW', '02.03', 'Pemantauan/Monitoring', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (168, 'PW', '02.04', 'Pengawasan Lainnya, Pendampingan, Sosialisasi, Perjanjian Kerja Sama', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (169, 'PW', '03.01', 'Laporan Hasil Audit Kinerja (LHA/LHP), Informasi Data Pendukung Pemeriksaan Dalam Negeri dan Luar Negeri', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (170, 'PW', '03.02', 'Laporan Hasil Audit Tujuan Tertentu (Audit Khusus)', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (171, 'PW', '03.03', 'Pemantauan/Monitoring BPK RI, BPKP RI, ORI, Inspektorat Jenderal', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (172, 'PW', '03.04', 'Pengawasan Lainnya, Pendampingan, Sosialisasi, Perjanjian Kerja Sama', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (173, 'PW', '03.05', 'Inspektorat Jenderal', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (174, 'PW', '04.01', 'Laporan Tindak Lanjut Hasil Audit Kinerja', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (175, 'PW', '04.02', 'Laporan Tindak Lanjut Hasil Audit Khusus', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (176, 'PW', '04.03', 'Tindak Lanjut BPKP RI, BPK RI, ITJEN', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (177, 'PW', '05.01', 'Reviu', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (178, 'PW', '05.02', 'Tindak Lanjut Reviu', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (179, 'PW', '06.01', 'Whistle Blowing System (WBS)', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (180, 'PW', '06.02', 'Gratifikasi', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (181, 'PW', '06.03', 'Pengaduan Tertulis (SMS Gateway, PO BOX 3489, Email ITJEN)', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (182, 'PW', '06.05', 'Pengaduan Melalui Aplikasi LAPOR (Layanan Pengaduan Secara Online Rakyat)', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (183, 'PW', '06.06', 'Pengaduan Ombudsman', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (184, 'PW', '07.01', 'Tanggapan/Telaahan Hukuman Disiplin Yang Tidak Ditindaklanjuti', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (185, 'PW', '07.02', 'Tanggapan/Telaahan Hukuman Disiplin Yang Ditindaklanjuti', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (186, 'PW', '07.03', 'Daftar Nama Pegawai Kementerian Imigrasi dan Pemasyarakatan yang Dikenakan Sanksi Hukuman Disiplin/Kartu Cela', '2026-02-26 01:55:45');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (187, 'PK', '01.01', 'Registrasi Tahanan dan Anak', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (188, 'PK', '01.02', 'Registrasi Narapidana dan Anak Binaan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (189, 'PK', '01.03', 'Registrasi Klien Pemasyarakatan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (190, 'PK', '01.04', 'Registrasi Titipan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (191, 'PK', '01.05', 'Administrasi Pelayanan Tahanan di Luar Rutan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (192, 'PK', '01.06', 'Peminjaman/Bon Narapidana dan Anak Binaan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (193, 'PK', '02.01', 'Admisi Orientasi', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (194, 'PK', '02.02', 'Asesmen dan Klasifikasi', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (195, 'PK', '03.01', 'Mutasi Tahanan dan Anak', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (196, 'PK', '03.02', 'Mutasi Narapidana dan Anak Binaan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (197, 'PK', '03.03', 'Mutasi Klien Pemasyarakatan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (198, 'PK', '04.01', 'Layanan Kepribadian', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (199, 'PK', '04.02', 'Layanan Kemandirian', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (200, 'PK', '04.03', 'Layanan Pelindungan Hukum Tahanan dan Anak', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (201, 'PK', '04.04', 'Pengeluaran Tahanan dan Anak', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (202, 'PK', '04.05', 'Tim Pertimbangan Pemasyarakatan Pelayanan Tahanan dan Anak', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (203, 'PK', '05.01', 'Pembinaan Kepribadian', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (204, 'PK', '05.02', 'Pembinaan Kemandirian', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (205, 'PK', '05.03', 'Asimilasi dan Integrasi Narapidana dan Anak Binaan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (206, 'PK', '05.04', 'Pengeluaran Narapidana dan Anak Binaan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (207, 'PK', '05.05', 'Tim Pertimbangan Pemasyarakatan Pembinaan Narapidana dan Anak Binaan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (208, 'PK', '06.01', 'Penelitian Kemasyarakatan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (209, 'PK', '06.02', 'Pendampingan Klien Pemasyarakatan dan Upaya Keadilan Restoratif Pemasyarakatan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (210, 'PK', '06.03', 'Pembimbingan Klien Pemasyarakatan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (211, 'PK', '06.04', 'Pengawasan Klien Pemasyarakatan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (212, 'PK', '06.05', 'Tim Pertimbangan Pemasyarakatan Pembimbingan Klien Pemasyarakatan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (213, 'PK', '07.01', 'Perawatan Kesehatan Dasar', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (214, 'PK', '07.02', 'Perawatan Kesehatan Lanjutan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (215, 'PK', '07.03', 'Perawatan Kesehatan Khusus', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (216, 'PK', '07.04', 'Kebutuhan Dasar dan Kesehatan Lingkungan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (217, 'PK', '08.01', 'Intelijen Pemasyarakatan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (218, 'PK', '08.02', 'Pencegahan Gangguan Keamanan dan Pemeliharaan Keamanan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (219, 'PK', '08.03', 'Penindakan dan Pemulihan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (220, 'PK', '09.01', 'Pencegahan dan Pengendalian', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (221, 'PK', '09.02', 'Fasilitasi Advokasi dan Investigasi Internal', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (222, 'PK', '10.01', 'Pengelolaan Data dan Informasi', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (223, 'PK', '10.02', 'Statistik Tahanan dan Anak', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (224, 'PK', '10.03', 'Statistik Narapidana dan Anak Binaan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (225, 'PK', '10.04', 'Statistik Klien Pemasyarakatan', '2026-02-26 01:56:47');
INSERT INTO `tipe_surat` (`id`, `buku_kode`, `kode`, `nama`, `created_at`) VALUES (226, 'PK', '10.05', 'Statistik Titipan', '2026-02-26 01:56:47');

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
INSERT INTO `users` (`id`, `nama`, `username`, `password`, `role`, `created_at`, `updated_at`, `refresh_token`) VALUES (1, 'Administrator', 'admin', '$2b$10$VfZjiA7ulj0TG7pZLF8uJenJ2/2dVQUMt9irp8087bo/IAxYysRDq', 'admin', '2026-02-27 04:26:52', '2026-02-28 09:32:36', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwidXNlcm5hbWUiOiJhZG1pbiIsIm5hbWUiOiJBZG1pbmlzdHJhdG9yIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzcyMjcxMTU2LCJleHAiOjE3NzI4NzU5NTZ9.9qP49LsXae5QCPKFWtjR-w96Jix-g-DRHvOjl13_4Ho');
INSERT INTO `users` (`id`, `nama`, `username`, `password`, `role`, `created_at`, `updated_at`, `refresh_token`) VALUES (2, 'Operator Landing', 'operator', '$2b$10$6B3OrzA16mjLYsidenOE8earTo22tyZGiScObBHyrV0dkjiyT3Hdm', 'operator', '2026-02-27 04:26:52', '2026-02-28 08:43:31', NULL);
INSERT INTO `users` (`id`, `nama`, `username`, `password`, `role`, `created_at`, `updated_at`, `refresh_token`) VALUES (3, 'Petugas Surat', 'surat', '$2b$10$MCC2nveWHJNO5zBxGLV4VuVdt8t9kAuwstIf3BS7xOlF/tJSHpPcS', 'petugas_surat', '2026-02-27 04:26:52', '2026-02-28 08:43:32', NULL);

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
  `kelurahan` VARCHAR(128) NOT NULL,
  `kecamatan` VARCHAR(128) NOT NULL,
  `kabupaten` VARCHAR(128) NOT NULL,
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
