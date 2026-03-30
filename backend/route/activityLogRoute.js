const express = require("express");
const router = express.Router();
const ActivityLog = require("../model/activityLogModel");

router.get("/", async (req, res) => {
  try {
    const logs = await ActivityLog.getAll();
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const user =
      req.body?.userName ||
      req.body?.user ||
      req.body?.actor ||
      req.body?.createdBy ||
      req.body?.updatedBy ||
      "System";
    const { action, module, description } = req.body || {};

    if (!action || !module || !description) {
      return res
        .status(400)
        .json({ message: "action, module, dan description wajib diisi" });
    }

    const id = await ActivityLog.create({
      user,
      action,
      module,
      description,
    });

    res.status(201).json({ message: "Activity log tersimpan", id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
