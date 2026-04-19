const express = require("express");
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
    console.error("Gagal menyimpan activity log wajib lapor:", err.message);
  }
};

/* =========================
   CREATE WAJIB LAPOR (PUBLIC)
========================= */
router.post("/", async (req, res) => {
  try {
    const payload = req.body;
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
    const [rows] = await dbPromise.query(
      `SELECT * FROM wajib_lapor ORDER BY id DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Gagal ambil data wajib lapor:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   ACC WAJIB LAPOR
========================= */
router.post("/acc/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Ambil data laporan
    const [reportRows] = await dbPromise.query(
      `SELECT * FROM wajib_lapor WHERE id = ?`,
      [id]
    );

    if (reportRows.length === 0) {
      return res.status(404).json({ message: "Laporan tidak ditemukan" });
    }

    const report = reportRows[0];

    // 2. Cari klien berdasarkan nomor_sk
    const [clientRows] = await dbPromise.query(
      `SELECT id, nama FROM klien WHERE nomor_sk = ?`,
      [report.nomor_sk]
    );

    if (clientRows.length === 0) {
      return res.status(404).json({ 
        message: "Klien dengan Nomor SK tersebut tidak ditemukan. ACC tidak dapat dilakukan.",
        nomor_sk: report.nomor_sk
      });
    }

    const client = clientRows[0];

    // 3. Simpan ke history dengan data lengkap
    await dbPromise.query(
      `INSERT INTO wajib_lapor_history SET ?`,
      {
        client_id: client.id,
        nama_lengkap: report.nama_lengkap,
        kategori_klien: report.kategori_klien,
        jenis_kelamin: report.jenis_kelamin,
        nomor_sk: report.nomor_sk,
        tempat_bimbingan: report.tempat_bimbingan,
        status_klien: report.status_klien,
        alamat_domisili: report.alamat_domisili,
        nomor_hp_klien: report.nomor_hp_klien,
        nomor_hp_penjamin: report.nomor_hp_penjamin,
        nama_pk: report.nama_pk,
        pertanyaan_keluhan: report.pertanyaan_keluhan,
        report_date: report.created_at,
        acc_date: new Date()
      }
    );

    // 4. Hapus laporan asli (karenasudahdi-acc dan datanya sudah dipindah)
    await dbPromise.query(
      `DELETE FROM wajib_lapor WHERE id = ?`,
      [id]
    );

    // 5. Log aktivitas
    await writeLog({
      user: actorFromReq(req),
      action: "APPROVE",
      module: "WAJIB_LAPOR",
      description: `Menyetujui (ACC) wajib lapor klien: ${client.nama} (SK: ${report.nomor_sk})`,
    });

    res.json({ message: "Wajib lapor berhasil disetujui dan masuk ke histori klien." });
  } catch (error) {
    console.error("Error ACC wajib lapor:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   GET HISTORY BY CLIENT ID
========================= */
router.get("/history/:clientId", authMiddleware, async (req, res) => {
  try {
    const { clientId } = req.params;
    const [rows] = await dbPromise.query(
      `SELECT * FROM wajib_lapor_history WHERE client_id = ? ORDER BY report_date DESC`,
      [clientId]
    );
    res.json(rows);
  } catch (error) {
    console.error("Gagal ambil history wajib lapor:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   DELETE (DASHBOARD)
========================= */
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await dbPromise.query(
      `SELECT id, nama_lengkap FROM wajib_lapor WHERE id = ?`,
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
      description: `Menghapus data wajib lapor klien: ${rows[0]?.nama_lengkap || `#${id}`}`,
    });

    res.json({ message: "Data wajib lapor berhasil dihapus" });
  } catch (error) {
    console.error("Error DELETE wajib lapor:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
