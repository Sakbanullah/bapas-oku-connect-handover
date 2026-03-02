const express = require("express");
const router = express.Router();
const Pegawai = require("../model/pegawaiModel");
const JobMonitoring = require("../model/jobMonitoringModel");
const ActivityLog = require("../model/activityLogModel");
const multer = require("multer");
const fs = require("fs");
const upload = multer({ dest: "uploads/" });

// use fields so we can upload foto and zip simultaneously
const cpUpload = upload.fields([
  { name: "foto", maxCount: 1 },
  { name: "zip", maxCount: 1 },
]);

const actorFromReq = (req) =>
  req.body?.userName ||
  req.body?.user ||
  req.body?.actor ||
  req.body?.createdBy ||
  req.body?.updatedBy ||
  "System";

const writeLog = async (data) => {
  try {
    await ActivityLog.create(data);
  } catch (err) {
    console.error("Gagal menyimpan activity log pegawai:", err.message);
  }
};

// GET all pegawai
router.get("/", async (req, res) => {
  try {
    const data = await Pegawai.getAll(req.query.kategori);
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
    await writeLog({
      user: actorFromReq(req),
      action: "CREATE",
      module: "PEGAWAI",
      description: `Menambah pegawai: ${body.nama || `#${insertId}`}`,
    });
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
    await writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "PEGAWAI",
      description: `Memperbarui pegawai #${req.params.id}${body.nama ? ` (${body.nama})` : ""}`,
    });
    res.json({ message: "Pegawai berhasil diperbarui" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const existing = await Pegawai.getById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Pegawai tidak ditemukan" });
    }

    const deletedJobs = await JobMonitoring.deleteByAssignedPegawai(
      req.params.id,
      existing.nama,
    );
    await Pegawai.delete(req.params.id);
    await writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "PEGAWAI",
      description: `Menghapus pegawai: ${existing.nama || `#${req.params.id}`}${deletedJobs ? ` (job terhapus: ${deletedJobs})` : ""}`,
    });
    res.json({
      message: "Pegawai berhasil dihapus",
      deletedJobs,
    });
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
});

module.exports = router;
