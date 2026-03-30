// route/kodeTipeRoute.js
const express = require("express");
const router = express.Router();
const KodeTipe = require("../model/kodeTipeModel");
const ActivityLog = require("../model/activityLogModel");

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
    console.error("Gagal menyimpan activity log kode tipe:", err.message);
  }
};

// GET semua
router.get("/", async (req, res) => {
  try {
    const data = await KodeTipe.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET by ID
router.get("/:id", async (req, res) => {
  try {
    const data = await KodeTipe.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST (tambah)
router.post("/", async (req, res) => {
  try {
    const { buku_kode, kode, nama } = req.body;

    if (!buku_kode || !kode || !nama) {
      return res.status(400).json({ message: "Semua field wajib diisi" });
    }

    const insertId = await KodeTipe.create({ buku_kode, kode, nama });

    writeLog({
      user: actorFromReq(req),
      action: "CREATE",
      module: "SURAT",
      description: `Menambah kode tipe: ${nama || kode || `#${insertId}`}`,
    });

    res.status(201).json({
      message: "Data berhasil ditambahkan",
      id: insertId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT (update)
router.put("/:id", async (req, res) => {
  try {
    const { buku_kode, kode, nama } = req.body;

    await KodeTipe.update(req.params.id, {
      buku_kode,
      kode,
      nama,
    });

    writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "SURAT",
      description: `Memperbarui kode tipe #${req.params.id}${nama ? ` (${nama})` : ""}`,
    });

    res.json({ message: "Data berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const existing = await KodeTipe.getById(req.params.id);
    await KodeTipe.delete(req.params.id);
    writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "SURAT",
      description: `Menghapus kode tipe: ${existing?.nama || existing?.kode || `#${req.params.id}`}`,
    });
    res.json({ message: "Data berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
