const express = require("express");
const {
  getAllBukuSurat,
  getBukuSuratById,
  createBukuSurat,
  updateBukuSurat,
  deleteBukuSurat,
} = require("../model/bukuSuratModel");
const ActivityLog = require("../model/activityLogModel");

const router = express.Router();

const actorFromReq = (req) =>
  req.body?.userName ||
  req.body?.user ||
  req.body?.actor ||
  req.body?.createdBy ||
  req.body?.updatedBy ||
  "System";

const writeLog = async (data) => {
  try {
    await ActivityLog.create(data);
  } catch (err) {
    console.error("Gagal menyimpan activity log buku surat:", err.message);
  }
};

// GET all
router.get("/", (req, res) => {
  getAllBukuSurat((err, data) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(data);
  });
});

// GET by ID
router.get("/:id", (req, res) => {
  getBukuSuratById(req.params.id, (err, data) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!data)
      return res.status(404).json({ message: "Buku surat tidak ditemukan" });
    res.json(data);
  });
});

// POST create
router.post("/", (req, res) => {
  const { kode, nama } = req.body;
  if (!kode || !nama)
    return res.status(400).json({ message: "Kode dan Nama wajib diisi" });

  createBukuSurat({ kode, nama }, (err, newBuku) => {
    if (err) return res.status(500).json({ error: err.message });
    writeLog({
      user: actorFromReq(req),
      action: "CREATE",
      module: "SURAT",
      description: `Menambah buku surat: ${nama || kode || `#${newBuku?.id}`}`,
    });
    res.status(201).json(newBuku);
  });
});

// PUT update
router.put("/:id", (req, res) => {
  const { kode, nama } = req.body;
  updateBukuSurat(req.params.id, { kode, nama }, (err, updated) => {
    if (err) return res.status(500).json({ error: err.message });
    writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "SURAT",
      description: `Memperbarui buku surat #${req.params.id}${nama ? ` (${nama})` : ""}`,
    });
    res.json(updated);
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  getBukuSuratById(id, (getErr, existing) => {
    if (getErr) return res.status(500).json({ error: getErr.message });
    deleteBukuSurat(id, (err) => {
      if (err) return res.status(500).json({ error: err.message });
      writeLog({
        user: actorFromReq(req),
        action: "DELETE",
        module: "SURAT",
        description: `Menghapus buku surat: ${existing?.nama || existing?.kode || `#${id}`}`,
      });
      res.json({ message: "Buku surat dihapus", id: req.params.id });
    });
  });
});

module.exports = router;
