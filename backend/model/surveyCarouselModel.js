const db = require("../db");
const dbPromise = db.promise();

const isMissingTable = (err) => err?.code === "ER_NO_SUCH_TABLE";

let ensureTablePromise = null;
const ensureTable = async () => {
  if (!ensureTablePromise) {
    ensureTablePromise = dbPromise.query(
      `CREATE TABLE IF NOT EXISTS survey_carousel (
        id INT AUTO_INCREMENT PRIMARY KEY,
        judul VARCHAR(255) NULL,
        jenis VARCHAR(20) NULL,
        gambar VARCHAR(255) NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`,
    );
  }
  await ensureTablePromise;
};

const runWithTable = async (fn) => {
  try {
    return await fn();
  } catch (err) {
    if (!isMissingTable(err)) throw err;
    await ensureTable();
    return await fn();
  }
};

const SurveyCarousel = {
  getAll: async (limit) => {
    return runWithTable(async () => {
      const params = [];
      let sql = `SELECT id, judul, jenis, gambar, created_at AS createdAt, updated_at AS updatedAt
        FROM survey_carousel
        ORDER BY updated_at DESC, id DESC`;
      if (Number.isFinite(limit) && limit > 0) {
        sql += " LIMIT ?";
        params.push(limit);
      }
      const [rows] = await dbPromise.query(sql, params);
      return rows;
    });
  },

  getById: async (id) => {
    return runWithTable(async () => {
      const [rows] = await dbPromise.query(
        `SELECT id, judul, jenis, gambar, created_at AS createdAt, updated_at AS updatedAt
         FROM survey_carousel
         WHERE id = ? LIMIT 1`,
        [id],
      );
      return rows[0];
    });
  },

  create: async (data) => {
    return runWithTable(async () => {
      const { judul, jenis, gambar } = data;
      const [result] = await dbPromise.query(
        `INSERT INTO survey_carousel (judul, jenis, gambar, created_at, updated_at)
         VALUES (?, ?, ?, NOW(), NOW())`,
        [judul || null, jenis || null, gambar || null],
      );
      return result.insertId;
    });
  },

  update: async (id, data) => {
    return runWithTable(async () => {
      const fields = [];
      const values = [];

      if (data.judul !== undefined) {
        fields.push("judul = ?");
        values.push(data.judul);
      }
      if (data.jenis !== undefined) {
        fields.push("jenis = ?");
        values.push(data.jenis);
      }
      if (data.gambar !== undefined) {
        fields.push("gambar = ?");
        values.push(data.gambar);
      }

      if (fields.length === 0) return;

      values.push(id);
      const sql = `UPDATE survey_carousel SET ${fields.join(
        ", ",
      )} WHERE id = ?`;
      await dbPromise.query(sql, values);
    });
  },

  delete: async (id) => {
    return runWithTable(async () => {
      await dbPromise.query("DELETE FROM survey_carousel WHERE id = ?", [id]);
    });
  },
};

module.exports = SurveyCarousel;
