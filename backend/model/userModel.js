const db = require("../db");

const User = {
  getAll: (callback) => {
    db.query("SELECT id, name, username, role FROM users ORDER BY id", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT id, name, username, role FROM users WHERE id = ?", [id], callback);
  },

  getByUsername: (username, callback) => {
    db.query("SELECT * FROM users WHERE username = ?", [username], callback);
  },

  create: (data, callback) => {
    const { name, username, password, role } = data;
    db.query(
      "INSERT INTO users (name, username, password, role) VALUES (?, ?, ?, ?)",
      [name, username, password, role],
      callback
    );
  },

  update: (id, data, callback) => {
    const { name, username, role } = data;
    db.query(
      "UPDATE users SET name=?, username=?, role=? WHERE id=?",
      [name, username, role, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM users WHERE id=?", [id], callback);
  },
};

module.exports = User;
