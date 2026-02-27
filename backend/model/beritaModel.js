const db = require("../db");
const dbPromise = db.promise();

const Berita = {
  getAll: async () => {
    const [rows] = await dbPromise.query(
      "SELECT * FROM berita ORDER BY id DESC",
    );
    return rows;
  },

  getById: async (id) => {
    const [rows] = await dbPromise.query(
      "SELECT * FROM berita WHERE id = ? LIMIT 1",
      [id],
    );
    return rows[0];
  },

  create: async (data) => {
    const { judul, isi, tanggal, gambar } = data;
    const [result] = await dbPromise.query(
      `INSERT INTO berita (judul, isi, tanggal, gambar, created_at) VALUES (?, ?, ?, ?, NOW())`,
      [judul, isi, tanggal, gambar || null],
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const fields = [];
    const values = [];

    if (data.judul !== undefined) {
      fields.push("judul = ?");
      values.push(data.judul);
    }
    if (data.isi !== undefined) {
      fields.push("isi = ?");
      values.push(data.isi);
    }
    if (data.tanggal !== undefined) {
      fields.push("tanggal = ?");
      values.push(data.tanggal);
    }
    if (data.gambar !== undefined) {
      fields.push("gambar = ?");
      values.push(data.gambar);
    }

    if (fields.length === 0) return;

    values.push(id);
    const sql = `UPDATE berita SET ${fields.join(", ")} WHERE id = ?`;
    await dbPromise.query(sql, values);
  },

  delete: async (id) => {
    await dbPromise.query("DELETE FROM berita WHERE id = ?", [id]);
  },
};

module.exports = Berita;
