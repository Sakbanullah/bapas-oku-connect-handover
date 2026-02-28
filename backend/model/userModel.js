const db = require("../db");
const dbPromise = db.promise();

const User = {
  findByUsername: async (username) => {
    const [rows] = await dbPromise.query(
      `SELECT id, nama AS name, username, password, role FROM users WHERE username = ? LIMIT 1`,
      [username],
    );
    return rows[0] || null;
  },

  updateRefreshToken: async (id, token) => {
    await dbPromise.query(`UPDATE users SET refresh_token = ? WHERE id = ?`, [
      token,
      id,
    ]);
  },

  findByRefreshToken: async (token) => {
    const [rows] = await dbPromise.query(
      `SELECT id, nama AS name, username, role FROM users WHERE refresh_token = ? LIMIT 1`,
      [token],
    );
    return rows[0] || null;
  },

  findById: async (id) => {
    const [rows] = await dbPromise.query(
      `SELECT id, nama AS name, username, password, role FROM users WHERE id = ? LIMIT 1`,
      [id],
    );
    return rows[0] || null;
  },

  updatePassword: async (userId, hashedPassword) => {
    await dbPromise.query(`UPDATE users SET password = ? WHERE id = ?`, [
      hashedPassword,
      userId,
    ]);
  },
};

module.exports = User;
