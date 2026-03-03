const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");
require("dotenv").config();

async function migratePasswords() {
  try {
    const con = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT,
    });

    // Create refresh_token column if not exists
    try {
      await con.query(
        `ALTER TABLE users ADD COLUMN refresh_token VARCHAR(500) DEFAULT NULL`,
      );
    } catch (e) {
      // Ignored if column already exists
    }

    const [users] = await con.query("SELECT id, password FROM users");

    for (const user of users) {
      if (!user.password.startsWith("$2b$")) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        await con.query("UPDATE users SET password = ? WHERE id = ?", [
          hashedPassword,
          user.id,
        ]);
        console.log(`Updated user ${user.id} password to hash`);
      }
    }

    console.log("User passwords migrated successfully!");
    await con.end();
  } catch (err) {
    console.error("Error migrating passwords:", err);
  }
}

migratePasswords();
