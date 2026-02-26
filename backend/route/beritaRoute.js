const express = require("express");
const router = express.Router();
const Berita = require("../model/beritaModel");

// GET all berita
router.get("/", (req, res) => {
  Berita.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET berita by id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  Berita.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(404).json({ error: "Berita tidak ditemukan" });
    res.json(results[0]);
  });
});

// CREATE berita
router.post("/", (req, res) => {
  const { judul, isi, tanggal, gambar, createdBy } = req.body;
  if (!judul || !isi || !tanggal)
    return res.status(400).json({ error: "Judul, isi, dan tanggal wajib diisi" });

  Berita.create({ judul, isi, tanggal, gambar, createdBy }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({
      message: "Berita berhasil ditambahkan",
      id: result.insertId,
    });
  });
});

// UPDATE berita
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { judul, isi, tanggal, gambar } = req.body;
  if (!judul || !isi || !tanggal)
    return res.status(400).json({ error: "Judul, isi, dan tanggal wajib diisi" });

  Berita.update(id, { judul, isi, tanggal, gambar }, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Berita berhasil diupdate" });
  });
});

// DELETE berita
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  Berita.delete(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Berita berhasil dihapus" });
  });
});

module.exports = router;
