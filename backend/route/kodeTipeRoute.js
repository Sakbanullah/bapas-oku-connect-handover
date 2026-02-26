const express = require("express");
const router = express.Router();
const KodeTipe = require("../model/kodeTipeModel");

// GET all kode tipe
router.get("/", (req, res) => {
  KodeTipe.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET kode tipe by id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  KodeTipe.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(404).json({ error: "Kode tipe tidak ditemukan" });
    res.json(results[0]);
  });
});

// GET kode tipe by buku id
router.get("/buku/:bukuId", (req, res) => {
  const { bukuId } = req.params;
  KodeTipe.getByBukuId(bukuId, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// CREATE kode tipe
router.post("/", (req, res) => {
  const { bukuId, kode, nama } = req.body;
  if (!bukuId || !kode || !nama)
    return res.status(400).json({ error: "BukuId, kode, dan nama wajib diisi" });

  KodeTipe.create({ bukuId, kode, nama }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({
      message: "Kode tipe berhasil dibuat",
      id: result.insertId,
    });
  });
});

// UPDATE kode tipe
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { bukuId, kode, nama } = req.body;
  if (!bukuId || !kode || !nama)
    return res.status(400).json({ error: "BukuId, kode, dan nama wajib diisi" });

  KodeTipe.update(id, { bukuId, kode, nama }, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Kode tipe berhasil diupdate" });
  });
});

// DELETE kode tipe
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  KodeTipe.delete(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Kode tipe berhasil dihapus" });
  });
});

module.exports = router;
