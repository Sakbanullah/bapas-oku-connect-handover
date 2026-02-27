const db = require("../db");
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
  },
};

module.exports = User;
