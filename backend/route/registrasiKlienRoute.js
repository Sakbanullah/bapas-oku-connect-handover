const express = require("express");
const multer = require("multer");
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();
const dbPromise = db.promise();

const KATEGORI_TO_TYPE = {
  DEWASA: "BKD",
  ANAK: "BKA",
};

const JENIS_KELAMIN_TO_KLIEN = {
  "LAKI-LAKI": "L",
  PEREMPUAN: "P",
  LAINNYA: "LAINNYA",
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
    await dbPromise.query(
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

    // Hapus dari registrasi
    await dbPromise.query(
      `DELETE FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    await dbPromise.commit();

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
      `SELECT id FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    await dbPromise.query(
      `DELETE FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    res.json({ message: "Registrasi ditolak dan dihapus" });
  } catch (error) {
    console.error("Error TOLAK:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
