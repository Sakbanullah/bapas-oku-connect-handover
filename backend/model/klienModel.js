const db = require("../db");
const dbPromise = db.promise();

const Klien = {
  getAll: async () => {
    const [rows] = await dbPromise.query(
      "SELECT * FROM klien ORDER BY id DESC",
    );
    return rows;
  },

  getById: async (id) => {
    const [rows] = await dbPromise.query(
      "SELECT * FROM klien WHERE id = ? LIMIT 1",
      [id],
    );
    return rows[0];
  },

  create: async (data) => {
    const { nama, type, perkara, tanggalMasuk } = data;

    const [result] = await dbPromise.query(
      `INSERT INTO klien 
       (nama, type, perkara, tanggal_masuk, created_at)
       VALUES (?, ?, ?, ?, NOW())`,
      [nama, type, perkara, tanggalMasuk],
    );

    return result.insertId;
  },

  update: async (id, data) => {
    const fields = [];
    const values = [];

    if (data.nama !== undefined) {
      fields.push("nama = ?");
      values.push(data.nama);
    }
    if (data.type !== undefined) {
      fields.push("type = ?");
      values.push(data.type);
    }
    if (data.perkara !== undefined) {
      fields.push("perkara = ?");
      values.push(data.perkara);
    }
    if (data.tanggalMasuk !== undefined) {
      fields.push("tanggal_masuk = ?");
      values.push(data.tanggalMasuk);
    }

    if (fields.length === 0) return;

    values.push(id);

    const sql = `UPDATE klien SET ${fields.join(", ")} WHERE id = ?`;
    await dbPromise.query(sql, values);
  },

  delete: async (id) => {
    await dbPromise.query("DELETE FROM klien WHERE id = ?", [id]);
  },
};

module.exports = Klien;
