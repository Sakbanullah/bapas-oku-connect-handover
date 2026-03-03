const express = require("express");
const router = express.Router();
const Job = require("../model/jobModel");

// GET all jobs
router.get("/", (req, res) => {
  Job.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET job by id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  Job.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(404).json({ error: "Job tidak ditemukan" });
    res.json(results[0]);
  });
});

// GET jobs by assigned to
router.get("/assigned-to/:userId", (req, res) => {
  const { userId } = req.params;
  Job.getByAssignedTo(userId, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET jobs by status
router.get("/status/:status", (req, res) => {
  const { status } = req.params;
  Job.getByStatus(status, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// CREATE job
router.post("/", (req, res) => {
  const { title, description, assignedTo, assignedBy, status, priority, dueDate } = req.body;
  if (!title || !assignedTo || !status || !priority)
    return res.status(400).json({ error: "Title, assignedTo, status, dan priority wajib diisi" });

  // createdAt will be set automatically by the database
  Job.create(
    { title, description, assignedTo, assignedBy, status, priority, dueDate },
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        message: "Job berhasil dibuat",
        id: result.insertId,
      });
    }
  );
});

// UPDATE job
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, assignedTo, status, priority, dueDate, completedAt } = req.body;
  if (!title || !assignedTo || !status || !priority)
    return res.status(400).json({ error: "Title, assignedTo, status, dan priority wajib diisi" });

  Job.update(id, { title, description, assignedTo, status, priority, dueDate, completedAt }, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Job berhasil diupdate" });
  });
});

// DELETE job
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  Job.delete(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Job berhasil dihapus" });
  });
});

module.exports = router;
