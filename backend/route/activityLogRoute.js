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

module.exports = router;
