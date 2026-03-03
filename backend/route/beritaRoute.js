const express = require("express");
const router = express.Router();
const Berita = require("../model/beritaModel");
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
    console.error("Gagal menyimpan activity log berita:", err.message);
  }
};

// GET all berita
router.get("/", async (req, res) => {
  try {
    const data = await Berita.getAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET by ID
router.get("/:id", async (req, res) => {
  try {
    const data = await Berita.getById(req.params.id);
    if (!data)
      return res.status(404).json({ message: "Berita tidak ditemukan" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST like
router.post("/:id/like", async (req, res) => {
  try {
    const data = await Berita.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Berita tidak ditemukan" });
    }

    await Berita.incrementLike(req.params.id);
    const updated = await Berita.getById(req.params.id);
    res.json({
      message: "Like berhasil ditambahkan",
      likeCount: updated?.likeCount || 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST unlike
router.post("/:id/unlike", async (req, res) => {
  try {
    const data = await Berita.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Berita tidak ditemukan" });
    }

    await Berita.decrementLike(req.params.id);
    const updated = await Berita.getById(req.params.id);
    res.json({
      message: "Like berhasil dibatalkan",
      likeCount: updated?.likeCount || 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST share
router.post("/:id/share", async (req, res) => {
  try {
    const data = await Berita.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Berita tidak ditemukan" });
    }

    await Berita.incrementShare(req.params.id);
    const updated = await Berita.getById(req.params.id);
    res.json({
      message: "Share berhasil ditambahkan",
      shareCount: updated?.shareCount || 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST view
router.post("/:id/view", async (req, res) => {
  try {
    const data = await Berita.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Berita tidak ditemukan" });
    }

    await Berita.incrementView(req.params.id);
    const updated = await Berita.getById(req.params.id);
    res.json({
      message: "View berhasil ditambahkan",
      viewCount: updated?.viewCount || 0,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create
router.post("/", upload.single("gambar"), async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) body.gambar = req.file.path; // simpan path gambar
    const insertId = await Berita.create(body);
    await writeLog({
      user: actorFromReq(req),
      action: "CREATE",
      module: "BERITA",
      description: `Menambah berita: ${body.judul || `#${insertId}`}`,
    });
    res
      .status(201)
      .json({ message: "Berita berhasil ditambahkan", id: insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update
router.put("/:id", upload.single("gambar"), async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.file) body.gambar = req.file.path;
    await Berita.update(req.params.id, body);
    await writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "BERITA",
      description: `Memperbarui berita #${req.params.id}${body.judul ? ` (${body.judul})` : ""}`,
    });
    res.json({ message: "Berita berhasil diperbarui" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const data = await Berita.getById(req.params.id);
    if (data?.gambar && fs.existsSync(data.gambar)) fs.unlinkSync(data.gambar);
    await Berita.delete(req.params.id);
    await writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "BERITA",
      description: `Menghapus berita: ${data?.judul || `#${req.params.id}`}`,
    });
    res.json({ message: "Berita berhasil dihapus" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
