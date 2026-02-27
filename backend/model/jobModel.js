const db = require("../db");

const Job = {
  getAll: (callback) => {
    db.query("SELECT * FROM jobs ORDER BY createdAt DESC", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM jobs WHERE id = ?", [id], callback);
  },

  getByAssignedTo: (userId, callback) => {
    db.query("SELECT * FROM jobs WHERE assignedTo = ? ORDER BY createdAt DESC", [userId], callback);
  },

  getByStatus: (status, callback) => {
    db.query("SELECT * FROM jobs WHERE status = ? ORDER BY createdAt DESC", [status], callback);
  },

  create: (data, callback) => {
    const { title, description, assignedTo, assignedBy, status, priority, dueDate } = data;
    // createdAt column has DEFAULT CURRENT_TIMESTAMP in schema
    db.query(
      "INSERT INTO jobs (title, description, assignedTo, assignedBy, status, priority, dueDate) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [title, description, assignedTo, assignedBy, status, priority, dueDate],
      callback
    );
  },

  update: (id, data, callback) => {
    const { title, description, assignedTo, status, priority, dueDate, completedAt } = data;
    db.query(
      "UPDATE jobs SET title=?, description=?, assignedTo=?, status=?, priority=?, dueDate=?, completedAt=? WHERE id=?",
      [title, description, assignedTo, status, priority, dueDate, completedAt, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM jobs WHERE id=?", [id], callback);
  },
};

module.exports = Job;
