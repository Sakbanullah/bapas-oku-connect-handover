const express = require("express");
const router = express.Router();
const ActivityLog = require("../model/activityLogModel");

// GET all activity logs
router.get("/", (req, res) => {
  ActivityLog.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET activity log by id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  ActivityLog.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(404).json({ error: "Activity log tidak ditemukan" });
    res.json(results[0]);
  });
});

// GET activity logs by user
router.get("/user/:user", (req, res) => {
  const { user } = req.params;
  ActivityLog.getByUser(user, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET activity logs by module
router.get("/module/:module", (req, res) => {
  const { module } = req.params;
  ActivityLog.getByModule(module, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// CREATE activity log
router.post("/", (req, res) => {
  const { user, action, module, description } = req.body;
  if (!user || !action || !module)
    return res.status(400).json({ error: "User, action, dan module wajib diisi" });

  const createdAt = new Date().toISOString();
  ActivityLog.create({ user, action, module, description, createdAt }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({
      message: "Activity log berhasil dibuat",
      id: result.insertId,
    });
  });
});

// DELETE activity log
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  ActivityLog.delete(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Activity log berhasil dihapus" });
  });
});

module.exports = router;
