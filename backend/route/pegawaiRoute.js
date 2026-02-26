const express = require("express");
const router = express.Router();
const Pegawai = require("../model/pegawaiModel");

// GET all pegawai
router.get("/", (req, res) => {
  Pegawai.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET pegawai by id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  Pegawai.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(404).json({ error: "Pegawai tidak ditemukan" });
    res.json(results[0]);
  });
});

// GET pegawai by kategori
router.get("/kategori/:kategori", (req, res) => {
  const { kategori } = req.params;
  Pegawai.getByKategori(kategori, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// CREATE pegawai
router.post("/", (req, res) => {
  const { nama, jabatan, kategori } = req.body;
  if (!nama || !jabatan || !kategori)
    return res.status(400).json({ error: "Nama, jabatan, dan kategori wajib diisi" });

  Pegawai.create({ nama, jabatan, kategori }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({
      message: "Pegawai berhasil ditambahkan",
      id: result.insertId,
    });
  });
});

// UPDATE pegawai
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nama, jabatan, kategori } = req.body;
  if (!nama || !jabatan || !kategori)
    return res.status(400).json({ error: "Nama, jabatan, dan kategori wajib diisi" });

  Pegawai.update(id, { nama, jabatan, kategori }, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Pegawai berhasil diupdate" });
  });
});

// DELETE pegawai
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  Pegawai.delete(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Pegawai berhasil dihapus" });
  });
});

module.exports = router;
