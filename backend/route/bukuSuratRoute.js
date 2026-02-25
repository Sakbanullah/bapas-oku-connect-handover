const express = require("express");
const {
  getAllBukuSurat,
  getBukuSuratById,
  createBukuSurat,
  updateBukuSurat,
  deleteBukuSurat,
} = require("../model/bukuSuratModel");

const router = express.Router();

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
    res.status(201).json(newBuku);
  });
});

// PUT update
router.put("/:id", (req, res) => {
  const { kode, nama } = req.body;
  updateBukuSurat(req.params.id, { kode, nama }, (err, updated) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(updated);
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  deleteBukuSurat(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Buku surat dihapus", id: req.params.id });
  });
});

module.exports = router;
