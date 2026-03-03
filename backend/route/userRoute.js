const express = require("express");
const router = express.Router();
const User = require("../model/userModel");

// GET all users
router.get("/", (req, res) => {
  User.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET user by id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  User.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(404).json({ error: "User tidak ditemukan" });
    res.json(results[0]);
  });
});

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: "Username dan password diperlukan" });

  User.getByUsername(username, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(401).json({ error: "Username atau password salah" });

    const user = results[0];
    if (user.password !== password)
      return res.status(401).json({ error: "Username atau password salah" });

    res.json({
      id: user.id,
      name: user.name,
      username: user.username,
      role: user.role,
    });
  });
});

// CREATE user
router.post("/", (req, res) => {
  const { name, username, password, role } = req.body;
  if (!name || !username || !password || !role)
    return res.status(400).json({ error: "Semua field wajib diisi" });

  User.create({ name, username, password, role }, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({
      message: "User berhasil dibuat",
      id: result.insertId,
    });
  });
});

// UPDATE user
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, username, role } = req.body;
  if (!name || !username || !role)
    return res.status(400).json({ error: "Semua field wajib diisi" });

  User.update(id, { name, username, role }, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User berhasil diupdate" });
  });
});

// DELETE user
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  User.delete(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User berhasil dihapus" });
  });
});

module.exports = router;
