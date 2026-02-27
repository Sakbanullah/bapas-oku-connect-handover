const express = require("express");
const router = express.Router();
const Berita = require("../model/beritaModel");
const multer = require("multer");
const fs = require("fs");

const upload = multer({ dest: "uploads/" });

// GET all berita
router.get("/", async (req, res) => {
  try {
    const data = await Berita.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET by ID
router.get("/:id", async (req, res) => {
  try {
    const data = await Berita.getById(req.params.id);
    if (!data)
      return res.status(404).json({ message: "Berita tidak ditemukan" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create
router.post("/", upload.single("gambar"), async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) body.gambar = req.file.path; // simpan path gambar
    const insertId = await Berita.create(body);
    res
      .status(201)
      .json({ message: "Berita berhasil ditambahkan", id: insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update
router.put("/:id", upload.single("gambar"), async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) body.gambar = req.file.path;
    await Berita.update(req.params.id, body);
    res.json({ message: "Berita berhasil diperbarui" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const data = await Berita.getById(req.params.id);
    if (data?.gambar && fs.existsSync(data.gambar)) fs.unlinkSync(data.gambar);
    await Berita.delete(req.params.id);
    res.json({ message: "Berita berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
