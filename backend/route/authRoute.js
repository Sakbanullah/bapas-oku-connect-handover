const express = require("express");
const router = express.Router();
const User = require("../model/userModel");
const ActivityLog = require("../model/activityLogModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const ACCESS_SECRET =
  process.env.ACCESS_TOKEN_SECRET || "bapas-secret-key-12345";
const REFRESH_SECRET =
  process.env.REFRESH_TOKEN_SECRET || "bapas-refresh-secret-12345";

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "Username dan password wajib diisi" });
    }

    const user = await User.findByUsername(username);
    if (!user) {
      return res.status(401).json({ message: "Username atau password salah" });
    }

    // Checking encrypted password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Username atau password salah" });
    }

    // Create payload
    const payload = {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    };

    // Sign Tokens
    const accessToken = jwt.sign(payload, ACCESS_SECRET, { expiresIn: "15m" });
    const refreshToken = jwt.sign(payload, REFRESH_SECRET, { expiresIn: "7d" });

    // Store refresh token in backend database
    await User.updateRefreshToken(user.id, refreshToken);

    try {
      await ActivityLog.create({
        user: user.name,
        action: "LOGIN",
        module: "AUTH",
        description: `${user.name} berhasil login`,
      });
    } catch (logErr) {}

    // Send Refresh Token as HttpOnly Cookie
    res.cookie("jwt", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    const userFormat = {
      id: user.id,
      name: user.name,
      username: user.username,
      role: user.role,
    };
    res.json({ accessToken, user: userFormat });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/refresh", async (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt) return res.status(401).json({ message: "Akses Ditolak" });

  const refreshToken = cookies.jwt;

  // verify if token exists in DB
  const foundUser = await User.findByRefreshToken(refreshToken);
  if (!foundUser) return res.status(403).json({ message: "Token Ditolak" });

  jwt.verify(refreshToken, REFRESH_SECRET, (err, decoded) => {
    if (err || foundUser.username !== decoded.username)
      return res.status(403).json({ message: "Token Invalid" });

    // Create new Access Token
    const payload = {
      id: foundUser.id,
      username: foundUser.username,
      name: foundUser.name,
      role: foundUser.role,
    };

    const accessToken = jwt.sign(payload, ACCESS_SECRET, { expiresIn: "15m" });
    res.json({ accessToken });
  });
});

router.post("/logout", async (req, res) => {
  const cookies = req.cookies;
  if (!cookies?.jwt) return res.sendStatus(204);

  const refreshToken = cookies.jwt;
  const foundUser = await User.findByRefreshToken(refreshToken);

  if (foundUser) {
    // Clear refresh token from DB
    await User.updateRefreshToken(foundUser.id, null);
  }

  // Clear cookie
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
  });
  res.sendStatus(204);
});

module.exports = router;
