const express = require("express");
const router = express.Router();
const Pegawai = require("../model/pegawaiModel");
<<<<<<< HEAD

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
=======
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

// DOWNLOAD ZIP file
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
>>>>>>> a4c1ddff00adaf8396036bfd7452f9526a918166
});

module.exports = router;
