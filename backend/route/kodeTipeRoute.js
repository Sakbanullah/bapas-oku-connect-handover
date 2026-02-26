<<<<<<< HEAD
=======
// route/kodeTipeRoute.js
>>>>>>> a4c1ddff00adaf8396036bfd7452f9526a918166
const express = require("express");
const router = express.Router();
const KodeTipe = require("../model/kodeTipeModel");

<<<<<<< HEAD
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
=======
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

    res.json({ message: "Data berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await KodeTipe.delete(req.params.id);
    res.json({ message: "Data berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
>>>>>>> a4c1ddff00adaf8396036bfd7452f9526a918166
});

module.exports = router;
