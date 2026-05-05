const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const ActivityLog = require("../model/activityLogModel");
const BukuTamu = require("../model/bukuTamuModel");

const router = express.Router();

const actorFromReq = (req) => req.user?.name || req.user?.username || "System";

const writeLog = async (data) => {
  try {
    await ActivityLog.create(data);
  } catch (err) {
    console.error("Gagal menyimpan activity log buku tamu:", err.message);
  }
};

router.post("/", async (req, res) => {
  try {
    const id = await BukuTamu.create(req.body);
    res.status(201).json({
      message: "Buku tamu berhasil dikirim",
      id,
    });
  } catch (error) {
    console.error("Gagal membuat buku tamu:", error);
    res.status(500).json({ error: error.message });
  }
});

router.get("/", authMiddleware, async (req, res) => {
  try {
    const rows = await BukuTamu.getAll();
    res.json(rows);
  } catch (error) {
    console.error("Gagal ambil data buku tamu:", error);
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const row = await BukuTamu.getById(id);

    if (!row) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    await BukuTamu.delete(id);

    await writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "BUKU_TAMU",
      description: `Menghapus data buku tamu: ${row.nama_lengkap || `#${id}`}`,
    });

    res.json({ message: "Data buku tamu berhasil dihapus" });
  } catch (error) {
    console.error("Error DELETE buku tamu:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
