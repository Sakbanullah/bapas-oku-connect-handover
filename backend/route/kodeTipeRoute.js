// route/kodeTipeRoute.js
const express = require("express");
const router = express.Router();
const KodeTipe = require("../model/kodeTipeModel");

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

    // ensure buku_kode is provided as string; it corresponds to buku_surat.kode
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
});

module.exports = router;
