const express = require("express");
const router = express.Router();
const Klien = require("../model/klienModel");

// GET all klien
router.get("/", (req, res) => {
  Klien.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET klien by id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  Klien.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(404).json({ error: "Klien tidak ditemukan" });
    res.json(results[0]);
  });
});

// GET klien by type
router.get("/type/:type", (req, res) => {
  const { type } = req.params;
  Klien.getByType(type, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// CREATE klien
router.post("/", (req, res) => {
  const { nama, type, perkara, tanggalMasuk } = req.body;
  if (!nama || !type || !perkara || !tanggalMasuk)
    return res.status(400).json({ error: "Semua field wajib diisi" });

  Klien.create({ nama, type, perkara, tanggalMasuk }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({
      message: "Klien berhasil ditambahkan",
      id: result.insertId,
    });
  });
});

// UPDATE klien
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nama, type, perkara, tanggalMasuk } = req.body;
  if (!nama || !type || !perkara || !tanggalMasuk)
    return res.status(400).json({ error: "Semua field wajib diisi" });

  Klien.update(id, { nama, type, perkara, tanggalMasuk }, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Klien berhasil diupdate" });
  });
});

// DELETE klien
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  Klien.delete(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Klien berhasil dihapus" });
  });
});

module.exports = router;
