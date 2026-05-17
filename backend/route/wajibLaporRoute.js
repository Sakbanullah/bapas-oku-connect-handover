const express = require("express");
const multer = require("multer");
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");
const ActivityLog = require("../model/activityLogModel");
const WajibLapor = require("../model/wajibLaporModel");

const router = express.Router();
const dbPromise = db.promise();
const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 5 * 1024 * 1024 },
});

const actorFromReq = (req) => req.user?.name || req.user?.username || "System";

const writeLog = async (data) => {
  try {
    await ActivityLog.create(data);
  } catch (err) {
    console.error("Gagal menyimpan activity log wajib lapor:", err.message);
  }
};

/* =========================
   CREATE WAJIB LAPOR (PUBLIC)
========================= */
router.post("/", upload.single("foto"), async (req, res) => {
  try {
    await WajibLapor.ensureSchema();

    const payload = {
      nama: req.body.nama,
      wilayah: req.body.wilayah || null,
      asal: req.body.asal || null,
      tempat_tinggal: req.body.tempat_tinggal || null,
      no_tlpn: req.body.no_tlpn || null,
      kegiatan_hari_ini: req.body.kegiatan_hari_ini || null,
      foto: req.file?.path || null,
    };

    if (
      !payload.nama ||
      !payload.wilayah ||
      !payload.asal ||
      !payload.tempat_tinggal ||
      !payload.no_tlpn ||
      !payload.kegiatan_hari_ini ||
      !payload.foto
    ) {
      return res.status(400).json({ message: "Semua field wajib lapor harus diisi" });
    }

    const [result] = await dbPromise.query(
      `INSERT INTO wajib_lapor SET ?`,
      payload
    );

    res.status(201).json({
      message: "Wajib lapor berhasil dikirim",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Gagal membuat wajib lapor:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   GET ALL (DASHBOARD)
========================= */
router.get("/", authMiddleware, async (req, res) => {
  try {
    await WajibLapor.ensureSchema();
    const [rows] = await dbPromise.query(
      `SELECT id, nama, wilayah, asal, tempat_tinggal, no_tlpn, kegiatan_hari_ini, foto, created_at
       FROM wajib_lapor
       ORDER BY id DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Gagal ambil data wajib lapor:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   DELETE (DASHBOARD)
========================= */
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    await WajibLapor.ensureSchema();

    const [rows] = await dbPromise.query(
      `SELECT id, nama FROM wajib_lapor WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    await dbPromise.query(
      `DELETE FROM wajib_lapor WHERE id = ?`,
      [id]
    );

    await writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "WAJIB_LAPOR",
      description: `Menghapus data wajib lapor klien: ${rows[0]?.nama || `#${id}`}`,
    });

    res.json({ message: "Data wajib lapor berhasil dihapus" });
  } catch (error) {
    console.error("Error DELETE wajib lapor:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
