const db = require("../db");
const dbPromise = db.promise();

const ActivityLog = {
  getAll: async () => {
    const [rows] = await dbPromise.query(
      `SELECT id, user_name AS user, action, module, description, created_at AS createdAt
       FROM activity_logs
       ORDER BY id DESC`,
    );
    return rows;
  },

  create: async (data) => {
    const { user, action, module, description } = data;
    const [result] = await dbPromise.query(
      `INSERT INTO activity_logs (user_name, action, module, description, created_at)
       VALUES (?, ?, ?, ?, NOW())`,
      [user, action, module, description],
    );
    return result.insertId;
  },
};

module.exports = ActivityLog;
