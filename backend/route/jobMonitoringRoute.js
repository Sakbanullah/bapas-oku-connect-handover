const express = require("express");
const router = express.Router();
const JobMonitoring = require("../model/jobMonitoringModel");
const Pegawai = require("../model/pegawaiModel");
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
    console.error("Gagal menyimpan activity log job:", err.message);
  }
};

router.get("/", async (req, res) => {
  try {
    const data = await JobMonitoring.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/pegawai-pk", async (req, res) => {
  try {
    const data = await Pegawai.getAll("pk");
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const data = await JobMonitoring.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Job monitoring tidak ditemukan" });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const insertId = await JobMonitoring.create(req.body);
    await writeLog({
      user: actorFromReq(req),
      action: "CREATE",
      module: "JOB",
      description: `Menambah job: ${req.body.title || `#${insertId}`}`,
    });
    res.status(201).json({ message: "Job monitoring berhasil ditambahkan", id: insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    await JobMonitoring.update(req.params.id, req.body);
    await writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "JOB",
      description: `Memperbarui job #${req.params.id}${req.body.title ? ` (${req.body.title})` : ""}`,
    });
    res.json({ message: "Job monitoring berhasil diperbarui" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.patch("/:id/status", async (req, res) => {
  try {
    await JobMonitoring.update(req.params.id, { status: req.body.status });
    await writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "JOB",
      description: `Memperbarui status job #${req.params.id} menjadi ${req.body.status}`,
    });
    res.json({ message: "Status job monitoring berhasil diperbarui" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const existing = await JobMonitoring.getById(req.params.id);
    await JobMonitoring.delete(req.params.id);
    await writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "JOB",
      description: `Menghapus job: ${existing?.title || `#${req.params.id}`}`,
    });
    res.json({ message: "Job monitoring berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
