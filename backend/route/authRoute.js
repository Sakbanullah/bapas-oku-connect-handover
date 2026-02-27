const express = require("express");
const router = express.Router();
const User = require("../model/userModel");
const ActivityLog = require("../model/activityLogModel");

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username dan password wajib diisi" });
    }

    const user = await User.findByUsernameAndPassword(username, password);
    if (!user) {
      return res.status(401).json({ message: "Username atau password salah" });
    }

    try {
      await ActivityLog.create({
        user: user.name,
        action: "LOGIN",
        module: "AUTH",
        description: `${user.name} berhasil login`,
      });
    } catch (logErr) {
      console.error("Gagal menyimpan activity log login:", logErr.message);
    }

    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
