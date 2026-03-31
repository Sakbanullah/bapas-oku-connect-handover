const express = require("express");
const multer = require("multer");
const RegistrasiKlien = require("../model/registrasiKlienModel");
const authMiddleware = require("../middleware/authMiddleware");

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = express.Router();

const fileFields = [
  { name: "foto_tampak_depan", maxCount: 1 },
  { name: "foto_tampak_kanan", maxCount: 1 },
  { name: "foto_tampak_kiri", maxCount: 1 },
  { name: "foto_ciri_khusus", maxCount: 1 },
  { name: "foto_cacat_tubuh", maxCount: 1 },
];

const extractFilePath = (files, fieldName) =>
  files?.[fieldName]?.[0]?.path || null;

const requireAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Akses ditolak" });
  }
  next();
};

router.post(
  "/",
  upload.fields(fileFields),
  async (req, res) => {
    try {
      const payload = {
        ...req.body,
        foto_tampak_depan: extractFilePath(req.files, "foto_tampak_depan"),
        foto_tampak_kanan: extractFilePath(req.files, "foto_tampak_kanan"),
        foto_tampak_kiri: extractFilePath(req.files, "foto_tampak_kiri"),
        foto_ciri_khusus: extractFilePath(req.files, "foto_ciri_khusus"),
        foto_cacat_tubuh: extractFilePath(req.files, "foto_cacat_tubuh"),
      };

      await RegistrasiKlien.create(payload);
      res.status(201).json({ message: "Registrasi berhasil dikirim" });
    } catch (error) {
      console.error("Gagal membuat registrasi klien:", error.message);
      res.status(500).json({ error: error.message });
    }
  },
);

router.get("/", authMiddleware, requireAdmin, async (req, res) => {
  try {
    const data = await RegistrasiKlien.getAll();
    res.json(data);
  } catch (error) {
    console.error("Gagal memuat registrasi klien:", error.message);
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", authMiddleware, requireAdmin, async (req, res) => {
  try {
    const data = await RegistrasiKlien.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }
    res.json(data);
  } catch (error) {
    console.error("Gagal memuat registrasi klien:", error.message);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
