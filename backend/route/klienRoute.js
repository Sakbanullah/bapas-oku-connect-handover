const express = require("express");
const router = express.Router();
const Klien = require("../model/klienModel");

// GET all
router.get("/", async (req, res) => {
  try {
    const data = await Klien.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET by id
router.get("/:id", async (req, res) => {
  try {
    const data = await Klien.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Klien tidak ditemukan" });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const insertId = await Klien.create(req.body);
    res.status(201).json({
      message: "Klien berhasil ditambahkan",
      id: insertId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT
router.put("/:id", async (req, res) => {
  try {
    await Klien.update(req.params.id, req.body);
    res.json({ message: "Klien berhasil diperbarui" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Klien.delete(req.params.id);
    res.json({ message: "Klien berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
