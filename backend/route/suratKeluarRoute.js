// backend/route/suratKeluarRoute.js
const express = require("express");
const router = express.Router();
const SuratKeluar = require("../model/SuratKeluar");
const ActivityLog = require("../model/activityLogModel");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const upload = multer({ dest: "uploads/" });

const actorFromReq = (req) =>
  req.body?.userName ||
  req.body?.user ||
  req.body?.actor ||
  req.body?.createdBy ||
  req.body?.updatedBy ||
  req.query?.user ||
  "System";

const writeLog = async (data) => {
  try {
    await ActivityLog.create(data);
  } catch (err) {
    console.error("Gagal menyimpan activity log surat keluar:", err.message);
  }
};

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
      body.filePath = req.file.path; // Store the actual file path
    }
    const result = await SuratKeluar.create(body);
    await writeLog({
      user: actorFromReq(req),
      action: "CREATE",
      module: "SURAT",
      description: `Membuat surat keluar: ${body.nomorSurat || body.nomor_surat || "(tanpa nomor)"}`,
    });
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
      body.filePath = req.file.path; // Store the actual file path
    }
    const result = await SuratKeluar.update(req.params.id, body);
    await writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "SURAT",
      description: `Memperbarui surat keluar #${req.params.id}${body.nomorSurat ? ` (${body.nomorSurat})` : ""}`,
    });
    res.json({ message: "Surat keluar diperbarui", result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const existing = await SuratKeluar.getById(req.params.id);
    const result = await SuratKeluar.delete(req.params.id);
    await writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "SURAT",
      description: `Menghapus surat keluar: ${existing?.nomorSurat || `#${req.params.id}`}`,
    });
    res.json({ message: "Surat keluar dihapus", result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DOWNLOAD PDF
router.get("/download/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = await SuratKeluar.getById(id);

    if (!data) {
      return res.status(404).json({ error: "File tidak ditemukan" });
    }

    const filePath = data.file_path || data.filePath;
    const fileName = data.file_name || data.fileName || "surat.pdf";

    if (!filePath || !fs.existsSync(filePath)) {
      return res.status(404).json({ error: "File tidak ada di server" });
    }

    // Kirim file ke client
    res.download(filePath, fileName, (err) => {
      if (err) console.error("Error download file:", err);
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
