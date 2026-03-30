const express = require("express");
const router = express.Router();
const SurveyCarousel = require("../model/surveyCarouselModel");
const ActivityLog = require("../model/activityLogModel");
const multer = require("multer");
const fs = require("fs");

const upload = multer({ dest: "uploads/" });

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
    console.error("Gagal menyimpan activity log survei:", err.message);
  }
};

// GET all (public)
router.get("/", async (req, res) => {
  try {
    const limit = Number.parseInt(req.query.limit, 10);
    const data = await SurveyCarousel.getAll(
      Number.isFinite(limit) ? limit : undefined,
    );
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET by ID
router.get("/:id", async (req, res) => {
  try {
    const data = await SurveyCarousel.getById(req.params.id);
    if (!data)
      return res.status(404).json({ message: "Data survei tidak ditemukan" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create
router.post("/", upload.single("gambar"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Gambar wajib diunggah" });
    }
    const body = { ...req.body, gambar: req.file.path };
    const insertId = await SurveyCarousel.create(body);
    await writeLog({
      user: actorFromReq(req),
      action: "CREATE",
      module: "SURVEI",
      description: `Menambah gambar survei: ${body.judul || `#${insertId}`}`,
    });
    res.status(201).json({
      message: "Gambar survei berhasil ditambahkan",
      id: insertId,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update
router.put("/:id", upload.single("gambar"), async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) {
      const existing = await SurveyCarousel.getById(req.params.id);
      if (existing?.gambar && fs.existsSync(existing.gambar)) {
        fs.unlinkSync(existing.gambar);
      }
      body.gambar = req.file.path;
    }
    await SurveyCarousel.update(req.params.id, body);
    await writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "SURVEI",
      description: `Memperbarui gambar survei #${req.params.id}${
        body.judul ? ` (${body.judul})` : ""
      }`,
    });
    res.json({ message: "Gambar survei berhasil diperbarui" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const data = await SurveyCarousel.getById(req.params.id);
    if (data?.gambar && fs.existsSync(data.gambar)) {
      fs.unlinkSync(data.gambar);
    }
    await SurveyCarousel.delete(req.params.id);
    await writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "SURVEI",
      description: `Menghapus gambar survei: ${
        data?.judul || `#${req.params.id}`
      }`,
    });
    res.json({ message: "Gambar survei berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
