const express = require("express");
const router = express.Router();
const Pegawai = require("../model/pegawaiModel");
const multer = require("multer");
const fs = require("fs");
const upload = multer({ dest: "uploads/" });

// use fields so we can upload foto and zip simultaneously
const cpUpload = upload.fields([
  { name: "foto", maxCount: 1 },
  { name: "zip", maxCount: 1 },
]);

// GET all pegawai
router.get("/", async (req, res) => {
  try {
    const data = await Pegawai.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DOWNLOAD ZIP file (must be before /:id to match /download/:id first)
router.get("/download/:id", async (req, res) => {
  try {
    const data = await Pegawai.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ error: "Data tidak ditemukan" });
    }
    const filePath = data.zip_file_path || data.zipFilePath;
    const fileName = data.zip_file_name || data.zipFileName || "archive.zip";
    if (!filePath || !fs.existsSync(filePath)) {
      return res.status(404).json({ error: "File tidak ada di server" });
    }
    res.download(filePath, fileName);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET by id
router.get("/:id", async (req, res) => {
  try {
    const data = await Pegawai.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Pegawai tidak ditemukan" });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create
router.post("/", cpUpload, async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.files) {
      if (req.files.foto && req.files.foto[0]) {
        body.foto = req.files.foto[0].path;
      }
      if (req.files.zip && req.files.zip[0]) {
        body.zipFileName = req.files.zip[0].originalname;
        body.zipFilePath = req.files.zip[0].path;
      }
    }
    const insertId = await Pegawai.create(body);
    res.status(201).json({ message: "Pegawai berhasil ditambahkan", id: insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update
router.put("/:id", cpUpload, async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.files) {
      if (req.files.foto && req.files.foto[0]) {
        body.foto = req.files.foto[0].path;
      }
      if (req.files.zip && req.files.zip[0]) {
        body.zipFileName = req.files.zip[0].originalname;
        body.zipFilePath = req.files.zip[0].path;
      }
    }
    await Pegawai.update(req.params.id, body);
    res.json({ message: "Pegawai berhasil diperbarui" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    await Pegawai.delete(req.params.id);
    res.json({ message: "Pegawai berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
