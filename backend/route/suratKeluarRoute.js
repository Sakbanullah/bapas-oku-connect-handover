// backend/route/suratKeluarRoute.js
const express = require("express");
const router = express.Router();
const SuratKeluar = require("../model/SuratKeluar");
const multer = require("multer");
const upload = multer({ dest: "uploads/" });

// GET all
router.get("/", async (req, res) => {
  try {
    const data = await SuratKeluar.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) {
      body.fileName = req.file.originalname;
      // expose a download URL for frontend
      body.fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }
    const result = await SuratKeluar.create(body);
    res.json({ message: "Surat keluar dibuat", result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// PUT update
router.put("/:id", upload.single("file"), async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) {
      body.fileName = req.file.originalname;
      body.fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    }
    const result = await SuratKeluar.update(req.params.id, body);
    res.json({ message: "Surat keluar diperbarui", result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const result = await SuratKeluar.delete(req.params.id);
    res.json({ message: "Surat keluar dihapus", result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
