const db = require("../db");
<<<<<<< HEAD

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
=======
const dbPromise = db.promise();

const User = {
  findByUsernameAndPassword: async (username, password) => {
    const [rows] = await dbPromise.query(
      `SELECT id, nama AS name, username, role
       FROM users
       WHERE username = ? AND password = ?
       LIMIT 1`,
      [username, password],
    );
    return rows[0] || null;
>>>>>>> 1ae9beba21cb8ee0d7e2729039616097cc979bd7
  },
};

module.exports = User;
