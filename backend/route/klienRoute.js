const express = require("express");
const router = express.Router();
const Klien = require("../model/klienModel");
const ActivityLog = require("../model/activityLogModel");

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
    console.error("Gagal menyimpan activity log klien:", err.message);
  }
};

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
    await writeLog({
      user: actorFromReq(req),
      action: "CREATE",
      module: "KLIEN",
      description: `Menambah klien: ${req.body.nama || `#${insertId}`}`,
    });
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
    await writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "KLIEN",
      description: `Memperbarui klien #${req.params.id}${req.body.nama ? ` (${req.body.nama})` : ""}`,
    });
    res.json({ message: "Klien berhasil diperbarui" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const existing = await Klien.getById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Klien tidak ditemukan" });
    }

    const deleteResult = await Klien.delete(req.params.id);
    await writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "KLIEN",
      description: `Menghapus klien: ${existing.nama || `#${req.params.id}`}${deleteResult.deletedAcceptedRegistrations ? ` (arsip registrasi terhapus: ${deleteResult.deletedAcceptedRegistrations})` : ""}`,
    });
    res.json({
      message: deleteResult.deletedAcceptedRegistrations
        ? "Klien dan data registrasi diterima terkait berhasil dihapus"
        : "Klien berhasil dihapus",
      deletedAcceptedRegistrations: deleteResult.deletedAcceptedRegistrations,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
