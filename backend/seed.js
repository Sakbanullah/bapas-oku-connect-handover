const mysql = require("mysql2");
const dotenv = require("dotenv");

dotenv.config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    process.exit(1);
  }
  console.log("Connected to MySQL database");
  seedData();
});

const seedData = () => {
  // Create Tables
  const createTablesSQL = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      username VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role ENUM('admin', 'operator', 'petugas_surat') NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS berita (
      id INT AUTO_INCREMENT PRIMARY KEY,
      judul VARCHAR(255) NOT NULL,
      isi LONGTEXT NOT NULL,
      gambar VARCHAR(255),
      tanggal DATE NOT NULL,
      createdBy VARCHAR(255),
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS pegawai (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nama VARCHAR(255) NOT NULL,
      jabatan VARCHAR(255),
      kategori VARCHAR(50),
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS klien (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nama VARCHAR(255) NOT NULL,
      type ENUM('BKD', 'BKA') NOT NULL,
      perkara VARCHAR(255),
      tanggalMasuk DATE NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS jobs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description LONGTEXT,
      assignedTo INT,
      assignedBy INT,
      status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending',
      priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
      dueDate DATE,
      completedAt TIMESTAMP NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS activity_logs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user VARCHAR(255),
      action VARCHAR(50),
      module VARCHAR(50),
      description TEXT,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS buku_surat (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nama VARCHAR(255) NOT NULL,
      kode VARCHAR(10) UNIQUE,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS kode_tipe (
      id INT AUTO_INCREMENT PRIMARY KEY,
      bukuId INT NOT NULL,
      kode VARCHAR(20),
      nama VARCHAR(255),
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (bukuId) REFERENCES buku_surat(id)
    );

    CREATE TABLE IF NOT EXISTS surat_keluar (
      id INT AUTO_INCREMENT PRIMARY KEY,
      tanggal DATE,
      nomorSurat VARCHAR(100) UNIQUE,
      bukuId INT,
      kodeTipe VARCHAR(20),
      nomorUrut VARCHAR(10),
      alamatTujuan TEXT,
      perihal TEXT,
      createdBy VARCHAR(255),
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (bukuId) REFERENCES buku_surat(id)
    );

    CREATE TABLE IF NOT EXISTS surat_masuk (
      id INT AUTO_INCREMENT PRIMARY KEY,
      tanggal DATE,
      nomorSurat VARCHAR(100) UNIQUE,
      suratDari VARCHAR(255),
      perihal TEXT,
      bukuId INT,
      fileName VARCHAR(255),
      filePath VARCHAR(255),
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (bukuId) REFERENCES buku_surat(id)
    );
  `;

  // Execute create tables
  const tables = createTablesSQL.split(";").filter((sql) => sql.trim());
  let tableIndex = 0;

  const createNextTable = () => {
    if (tableIndex < tables.length) {
      db.query(tables[tableIndex], (err) => {
        if (err) console.error("Error creating table:", err);
        else console.log("Table created:", tables[tableIndex].split("CREATE TABLE")[1].split("(")[0].trim());
        tableIndex++;
        createNextTable();
      });
    } else {
      insertData();
    }
  };

  createNextTable();
};

const insertData = () => {
  // Insert Users
  const users = [
    { name: "Administrator", username: "admin", password: "admin123", role: "admin" },
    { name: "Operator Landing", username: "operator", password: "operator123", role: "operator" },
    { name: "Petugas Surat", username: "surat", password: "surat123", role: "petugas_surat" },
  ];

  users.forEach((user) => {
    db.query("INSERT IGNORE INTO users SET ?", user, (err) => {
      if (err) console.error("Error inserting user:", err);
      else console.log("User inserted:", user.name);
    });
  });

  // Insert Berita
  const berita = [
    {
      judul: "Kunjungan Kerja Kepala Kanwil ke Bapas Kelas II OKU",
      isi: "Kepala Kantor Wilayah Kementerian Hukum dan HAM Sumatera Selatan melakukan kunjungan kerja ke Balai Pemasyarakatan (Bapas) Kelas II OKU Induk dalam rangka monitoring dan evaluasi kinerja.",
      gambar: "",
      tanggal: "2026-02-20",
      createdBy: "Admin",
    },
    {
      judul: "Sosialisasi Program Reintegrasi Sosial bagi Klien Pemasyarakatan",
      isi: "Bapas Kelas II OKU Induk mengadakan kegiatan sosialisasi program reintegrasi sosial bagi klien pemasyarakatan.",
      gambar: "",
      tanggal: "2026-02-15",
      createdBy: "Admin",
    },
    {
      judul: "Pelatihan Peningkatan Kapasitas Pembimbing Kemasyarakatan",
      isi: "Dalam rangka meningkatkan kompetensi Pembimbing Kemasyarakatan, Bapas Kelas II OKU Induk menyelenggarakan pelatihan peningkatan kapasitas.",
      gambar: "",
      tanggal: "2026-02-10",
      createdBy: "Admin",
    },
  ];

  berita.forEach((b) => {
    db.query("INSERT IGNORE INTO berita SET ?", b, (err) => {
      if (err) console.error("Error inserting berita:", err);
      else console.log("Berita inserted:", b.judul);
    });
  });

  // Insert Pegawai
  const pegawai = [
    { nama: "Drs. Ahmad Sudirman, M.H.", jabatan: "Kepala Bapas", kategori: "kepala" },
    { nama: "Hendra Wijaya, S.H., M.H.", jabatan: "Pejabat Struktural", kategori: "pejabat" },
    { nama: "Siti Rahayu, S.Psi.", jabatan: "Pembimbing Kemasyarakatan", kategori: "pk" },
    { nama: "Rini Marlina, S.E.", jabatan: "Kepegawaian", kategori: "kepegawaian" },
    { nama: "Budi Santoso, S.H.", jabatan: "PK Bimbingan Klien Dewasa", kategori: "bkd" },
    { nama: "Dewi Kartika, S.Sos.", jabatan: "PK Bimbingan Klien Anak", kategori: "bka" },
  ];

  pegawai.forEach((p) => {
    db.query("INSERT IGNORE INTO pegawai SET ?", p, (err) => {
      if (err) console.error("Error inserting pegawai:", err);
      else console.log("Pegawai inserted:", p.nama);
    });
  });

  // Insert Klien
  const klien = [
    { nama: "Andi Pratama", type: "BKD", perkara: "Narkotika", tanggalMasuk: "2026-01-15" },
    { nama: "Bambang Susilo", type: "BKD", perkara: "Pencurian", tanggalMasuk: "2026-01-20" },
    { nama: "Citra Dewi", type: "BKD", perkara: "Penipuan", tanggalMasuk: "2025-12-10" },
    { nama: "Dimas Aditya", type: "BKA", perkara: "Pencurian", tanggalMasuk: "2026-02-01" },
    { nama: "Eka Saputra", type: "BKA", perkara: "Narkotika", tanggalMasuk: "2026-01-25" },
  ];

  klien.forEach((k) => {
    db.query("INSERT IGNORE INTO klien SET ?", k, (err) => {
      if (err) console.error("Error inserting klien:", err);
      else console.log("Klien inserted:", k.nama);
    });
  });

  // Insert Buku Surat
  const bukuSurat = [
    { nama: "Perencanaan", kode: "PR" },
    { nama: "Keuangan", kode: "KU" },
    { nama: "Organisasi dan Tata Laksana", kode: "OT" },
    { nama: "Sumber Daya Manusia", kode: "SDM" },
    { nama: "Aparatur", kode: "SA" },
    { nama: "Pengelolaan BMN", kode: "PB" },
    { nama: "Umum", kode: "UM" },
    { nama: "Pengawasan", kode: "PW" },
    { nama: "Pemasyarakatan", kode: "PK" },
  ];

  bukuSurat.forEach((b) => {
    db.query("INSERT IGNORE INTO buku_surat SET ?", b, (err) => {
      if (err) console.error("Error inserting buku_surat:", err);
      else console.log("Buku Surat inserted:", b.nama);
    });
  });

  // Insert Kode Tipe (after buku_surat)
  setTimeout(() => {
    const kodeTipe = [
      { bukuId: 8, kode: "01.01", nama: "Kebijakan Pengawasan" },
      { bukuId: 8, kode: "02.03", nama: "Laporan Evaluasi" },
      { bukuId: 9, kode: "06.01", nama: "Bimbingan Klien Dewasa" },
      { bukuId: 9, kode: "06.02", nama: "Bimbingan Klien Anak" },
      { bukuId: 9, kode: "03.02", nama: "Pembinaan Teknis" },
      { bukuId: 4, kode: "01.01", nama: "Mutasi Pegawai" },
      { bukuId: 4, kode: "02.01", nama: "Kenaikan Pangkat" },
      { bukuId: 2, kode: "01.01", nama: "Anggaran Rutin" },
      { bukuId: 7, kode: "01.01", nama: "Surat Umum" },
      { bukuId: 1, kode: "01.01", nama: "Rencana Kerja" },
    ];

    kodeTipe.forEach((kt) => {
      db.query("INSERT IGNORE INTO kode_tipe SET ?", kt, (err) => {
        if (err) console.error("Error inserting kode_tipe:", err);
        else console.log("Kode Tipe inserted:", kt.nama);
      });
    });
  }, 1000);

  // Insert Activity Logs
  setTimeout(() => {
    const activityLogs = [
      { user: "Admin", action: "LOGIN", module: "AUTH", description: "Admin berhasil login" },
      { user: "Admin", action: "CREATE", module: "JOB", description: "Membuat job baru" },
      { user: "Admin", action: "CREATE", module: "BERITA", description: "Menambah berita baru" },
    ];

    activityLogs.forEach((log) => {
      db.query("INSERT IGNORE INTO activity_logs SET ?", log, (err) => {
        if (err) console.error("Error inserting activity_log:", err);
        else console.log("Activity Log inserted:", log.action);
      });
    });
  }, 2000);

  console.log("\n✅ Data seeding dimulai. Silakan tunggu...\n");

  setTimeout(() => {
    console.log("\n✅ Seeding completed!\n");
    db.end();
    process.exit(0);
  }, 3000);
};
