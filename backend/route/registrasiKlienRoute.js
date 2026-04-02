const express = require("express");
const multer = require("multer");
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();
const dbPromise = db.promise();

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
      `INSERT INTO registrasi_klien SET ?`,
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
      `SELECT * FROM registrasi_klien ORDER BY id DESC`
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
      `SELECT * FROM registrasi_klien WHERE id = ?`,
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
  const connection = await dbPromise.getConnection();

  try {
    await connection.beginTransaction();

    const { id } = req.body;

    if (!id) {
      await connection.rollback();
      return res.status(400).json({ message: "ID wajib ada" });
    }

    // Ambil data dari registrasi
    const [rows] = await connection.query(
      `SELECT * FROM registrasi_klien WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      await connection.rollback();
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    const data = rows[0];

    // Validasi
    if (!data.nama_lengkap || !data.kategori_klien) {
      await connection.rollback();
      return res.status(400).json({
        message: "Field wajib kosong (nama / kategori)",
      });
    }

    // Mapping field
    const klienData = {
      nama: data.nama_lengkap,
      jenisKelamin: data.jenis_kelamin || null,
      type: data.kategori_klien,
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
    await connection.query(
      `INSERT INTO klien SET ?`,
      klienData
    );

    // Hapus dari registrasi
    await connection.query(
      `DELETE FROM registrasi_klien WHERE id = ?`,
      [id]
    );

    await connection.commit();

    res.json({
      message: "Registrasi diterima dan dipindahkan ke klien",
    });
  } catch (error) {
    await connection.rollback();
    console.error("Error TERIMA:", error);
    res.status(500).json({ error: error.message });
  } finally {
    connection.release();
  }
});

/* =========================
   TOLAK
========================= */
router.delete("/tolak/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await dbPromise.query(
      `SELECT id FROM registrasi_klien WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    await dbPromise.query(
      `DELETE FROM registrasi_klien WHERE id = ?`,
      [id]
    );

    res.json({ message: "Registrasi ditolak dan dihapus" });
  } catch (error) {
    console.error("Error TOLAK:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;