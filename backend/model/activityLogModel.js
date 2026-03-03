const db = require("../db");

const ActivityLog = {
  getAll: (callback) => {
    db.query("SELECT * FROM activity_logs ORDER BY createdAt DESC", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM activity_logs WHERE id = ?", [id], callback);
  },

  getByUser: (user, callback) => {
    db.query("SELECT * FROM activity_logs WHERE user = ? ORDER BY createdAt DESC", [user], callback);
  },

  getByModule: (module, callback) => {
    db.query("SELECT * FROM activity_logs WHERE module = ? ORDER BY createdAt DESC", [module], callback);
  },

  create: (data, callback) => {
    const { user, action, module, description, createdAt } = data;
    db.query(
      "INSERT INTO activity_logs (user, action, module, description, createdAt) VALUES (?, ?, ?, ?, ?)",
      [user, action, module, description, createdAt],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM activity_logs WHERE id=?", [id], callback);
  },
};

module.exports = ActivityLog;
