const express = require("express");
const multer = require("multer");
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");
const ActivityLog = require("../model/activityLogModel");

const router = express.Router();
const dbPromise = db.promise();
const actorFromReq = (req) => req.user?.name || req.user?.username || "System";

const writeLog = async (data) => {
  try {
    await ActivityLog.create(data);
  } catch (err) {
    console.error("Gagal menyimpan activity log registrasi:", err.message);
  }
};

const KATEGORI_TO_TYPE = {
  DEWASA: "BKD",
  ANAK: "BKA",
};

const JENIS_KELAMIN_TO_KLIEN = {
  "LAKI-LAKI": "L",
  PEREMPUAN: "P",
  LAINNYA: "LAINNYA",
};

const ensureAcceptedTable = async () => {
  await dbPromise.query(`
    CREATE TABLE IF NOT EXISTS registrasi_klien_diterima (
      archive_id INT NOT NULL AUTO_INCREMENT,
      registrasi_online_id INT NOT NULL,
      klien_id INT DEFAULT NULL,
      accepted_by VARCHAR(255) DEFAULT NULL,
      accepted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      email VARCHAR(192) NOT NULL,
      tanggal_diterima DATE NOT NULL,
      nama_lengkap VARCHAR(255) NOT NULL,
      residivis ENUM('YA','TIDAK') NOT NULL DEFAULT 'TIDAK',
      tempat_lahir VARCHAR(255) NOT NULL,
      tanggal_lahir DATE NOT NULL,
      pendidikan VARCHAR(128) NOT NULL,
      pekerjaan_semula VARCHAR(255) NOT NULL,
      kategori_klien ENUM('DEWASA','ANAK') NOT NULL,
      jenis_kelamin ENUM('LAKI-LAKI','PEREMPUAN','LAINNYA') NOT NULL,
      agama ENUM('ISLAM','KRISTEN_PROTESTAN','KATOLIK','HINDU','BUDHA') NOT NULL,
      kelurahan VARCHAR(128) NOT NULL,
      kecamatan VARCHAR(128) NOT NULL,
      kabupaten VARCHAR(128) NOT NULL,
      nomor_hp_klien VARCHAR(32) NOT NULL,
      nama_ayah VARCHAR(255) NOT NULL,
      nomor_hp_penjamin VARCHAR(32) NOT NULL,
      nomor_register VARCHAR(64) DEFAULT NULL,
      nomor_sk VARCHAR(64) DEFAULT NULL,
      tanggal_sk DATE DEFAULT NULL,
      upt_asal ENUM('LAPAS KELAS II B MUARA DUA','LAPAS KELAS II B MARTAPURA','RUTAN KELAS II BATURAJA') NOT NULL,
      masa_pembimbingan ENUM('AWAL','LANJUTAN','PENGAKHIRAN') NOT NULL,
      tanggal_pembimbingan_awal DATE DEFAULT NULL,
      tanggal_pembimbingan_lanjutan DATE DEFAULT NULL,
      tanggal_pembimbingan_akhir DATE DEFAULT NULL,
      perkara VARCHAR(255) NOT NULL,
      masa_pidana VARCHAR(128) NOT NULL,
      tanggal_ditahan DATE NOT NULL,
      dua_per_tiga_mp VARCHAR(64) NOT NULL,
      ekspirasi DATE NOT NULL,
      jenis_laporan ENUM('ASIMILAI','ASMILIASI RUMAH','PB','CMB','CB') NOT NULL,
      nama_pk VARCHAR(255) NOT NULL,
      foto_tampak_depan VARCHAR(255) DEFAULT NULL,
      foto_tampak_kanan VARCHAR(255) DEFAULT NULL,
      foto_tampak_kiri VARCHAR(255) DEFAULT NULL,
      foto_ciri_khusus VARCHAR(255) DEFAULT NULL,
      foto_cacat_tubuh VARCHAR(255) DEFAULT NULL,
      keterangan_lain TEXT,
      source_created_at DATETIME DEFAULT NULL,
      source_updated_at DATETIME DEFAULT NULL,
      PRIMARY KEY (archive_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
  `);
};

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 5 * 1024 * 1024 },
});

const fileFields = [
  { name: "foto_tampak_depan", maxCount: 1 },
  { name: "foto_tampak_kanan", maxCount: 1 },
  { name: "foto_tampak_kiri", maxCount: 1 },
  { name: "foto_ciri_khusus", maxCount: 1 },
  { name: "foto_cacat_tubuh", maxCount: 1 },
];

const extractFilePath = (files, fieldName) =>
  files?.[fieldName]?.[0]?.path || null;

/* =========================
   CREATE REGISTRASI (PUBLIC)
========================= */
router.post("/", upload.fields(fileFields), async (req, res) => {
  try {
    const payload = {
      ...req.body,
      foto_tampak_depan: extractFilePath(req.files, "foto_tampak_depan"),
      foto_tampak_kanan: extractFilePath(req.files, "foto_tampak_kanan"),
      foto_tampak_kiri: extractFilePath(req.files, "foto_tampak_kiri"),
      foto_ciri_khusus: extractFilePath(req.files, "foto_ciri_khusus"),
      foto_cacat_tubuh: extractFilePath(req.files, "foto_cacat_tubuh"),
    };

    const [result] = await dbPromise.query(
      `INSERT INTO registrasi_klien_online SET ?`,
      payload
    );

    res.status(201).json({
      message: "Registrasi berhasil dikirim",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Gagal membuat registrasi:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   GET ALL (TANPA AUTH)
========================= */
router.get("/", async (req, res) => {
  try {
    const [rows] = await dbPromise.query(
      `SELECT * FROM registrasi_klien_online ORDER BY id DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Gagal ambil data:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   GET ACCEPTED
========================= */
router.get("/diterima", authMiddleware, async (req, res) => {
  try {
    await ensureAcceptedTable();

    const [rows] = await dbPromise.query(
      `SELECT * FROM registrasi_klien_diterima ORDER BY accepted_at DESC, archive_id DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Gagal ambil data registrasi diterima:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   GET BY ID
========================= */
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await dbPromise.query(
      `SELECT * FROM registrasi_klien_online WHERE id = ?`,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error("Gagal ambil detail:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   TERIMA (TRANSACTION BENAR)
========================= */
router.post("/terima", authMiddleware, async (req, res) => {
  try {
    await ensureAcceptedTable();
    await dbPromise.beginTransaction();

    const { id } = req.body;

    if (!id) {
      await dbPromise.rollback();
      return res.status(400).json({ message: "ID wajib ada" });
    }

    // Ambil data dari registrasi
    const [rows] = await dbPromise.query(
      `SELECT * FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      await dbPromise.rollback();
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    const data = rows[0];
    const mappedType = KATEGORI_TO_TYPE[data.kategori_klien];

    // Validasi
    if (!data.nama_lengkap || !mappedType) {
      await dbPromise.rollback();
      return res.status(400).json({
        message: "Data registrasi tidak valid untuk dipindahkan ke tabel klien",
      });
    }

    // Mapping field
    const klienData = {
      nama: data.nama_lengkap,
      jenisKelamin: JENIS_KELAMIN_TO_KLIEN[data.jenis_kelamin] || null,
      type: mappedType,
      tindakPidana: data.perkara || null,
      program: data.masa_pembimbingan || null,
      lamaPidana: data.masa_pidana || null,
      ekspirasiAkhir: data.ekspirasi || null,
      kelurahan: data.kelurahan || null,
      kecamatan: data.kecamatan || null,
      kabupaten: data.kabupaten || null,
      keterangan: data.keterangan_lain || null,
    };

    // Insert ke tabel klien
    const [klienInsertResult] = await dbPromise.query(
      `INSERT INTO klien
       (nama, jenis_kelamin, type, tindak_pidana, program, lama_pidana, ekspirasi_akhir, kelurahan, kecamatan, kabupaten, keterangan, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        klienData.nama,
        klienData.jenisKelamin,
        klienData.type,
        klienData.tindakPidana,
        klienData.program,
        klienData.lamaPidana,
        klienData.ekspirasiAkhir,
        klienData.kelurahan,
        klienData.kecamatan,
        klienData.kabupaten,
        klienData.keterangan,
      ]
    );
    const klienId = klienInsertResult.insertId || null;
    const acceptedBy = req.user?.name || req.user?.username || "System";

    await dbPromise.query(
      `INSERT INTO registrasi_klien_diterima
       (
         registrasi_online_id, klien_id, accepted_by, accepted_at, email, tanggal_diterima,
         nama_lengkap, residivis, tempat_lahir, tanggal_lahir, pendidikan, pekerjaan_semula,
         kategori_klien, jenis_kelamin, agama, kelurahan, kecamatan, kabupaten, nomor_hp_klien,
         nama_ayah, nomor_hp_penjamin, nomor_register, nomor_sk, tanggal_sk, upt_asal,
         masa_pembimbingan, tanggal_pembimbingan_awal, tanggal_pembimbingan_lanjutan,
         tanggal_pembimbingan_akhir, perkara, masa_pidana, tanggal_ditahan, dua_per_tiga_mp,
         ekspirasi, jenis_laporan, nama_pk, foto_tampak_depan, foto_tampak_kanan,
         foto_tampak_kiri, foto_ciri_khusus, foto_cacat_tubuh, keterangan_lain,
         source_created_at, source_updated_at
       )
       VALUES (?, ?, ?, NOW(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.id,
        klienId,
        acceptedBy,
        data.email,
        data.tanggal_diterima,
        data.nama_lengkap,
        data.residivis,
        data.tempat_lahir,
        data.tanggal_lahir,
        data.pendidikan,
        data.pekerjaan_semula,
        data.kategori_klien,
        data.jenis_kelamin,
        data.agama,
        data.kelurahan,
        data.kecamatan,
        data.kabupaten,
        data.nomor_hp_klien,
        data.nama_ayah,
        data.nomor_hp_penjamin,
        data.nomor_register,
        data.nomor_sk,
        data.tanggal_sk,
        data.upt_asal,
        data.masa_pembimbingan,
        data.tanggal_pembimbingan_awal,
        data.tanggal_pembimbingan_lanjutan,
        data.tanggal_pembimbingan_akhir,
        data.perkara,
        data.masa_pidana,
        data.tanggal_ditahan,
        data.dua_per_tiga_mp,
        data.ekspirasi,
        data.jenis_laporan,
        data.nama_pk,
        data.foto_tampak_depan,
        data.foto_tampak_kanan,
        data.foto_tampak_kiri,
        data.foto_ciri_khusus,
        data.foto_cacat_tubuh,
        data.keterangan_lain,
        data.created_at || null,
        data.updated_at || null,
      ]
    );

    // Hapus dari registrasi
    await dbPromise.query(
      `DELETE FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    await dbPromise.commit();

    await writeLog({
      user: actorFromReq(req),
      action: "ACCEPT",
      module: "REGISTRASI",
      description: `Menerima registrasi klien: ${data.nama_lengkap || `#${id}`}`,
    });

    res.json({
      message: "Registrasi diterima dan dipindahkan ke klien",
    });
  } catch (error) {
    try {
      await dbPromise.rollback();
    } catch (rollbackError) {
      console.error("Rollback TERIMA gagal:", rollbackError);
    }
    console.error("Error TERIMA:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   TOLAK
========================= */
router.delete("/tolak/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await dbPromise.query(
      `SELECT id, nama_lengkap FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    await dbPromise.query(
      `DELETE FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    await writeLog({
      user: actorFromReq(req),
      action: "REJECT",
      module: "REGISTRASI",
      description: `Menolak registrasi klien: ${rows[0]?.nama_lengkap || `#${id}`}`,
    });

    res.json({ message: "Registrasi ditolak dan dihapus" });
  } catch (error) {
    console.error("Error TOLAK:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
