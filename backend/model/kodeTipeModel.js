const db = require("../db");
const dbPromise = db.promise();

const KodeTipe = {
  // GET ALL
  getAll: async () => {
    const [rows] = await dbPromise.query(
      "SELECT * FROM tipe_surat ORDER BY id DESC",
    );
    return rows;
  },

  // GET BY ID
  getById: async (id) => {
    const [rows] = await dbPromise.query(
      "SELECT * FROM tipe_surat WHERE id = ?",
      [id],
    );
    return rows[0];
  },

  // CREATE
  create: async (data) => {
    const { buku_kode, kode, nama } = data;

    const [result] = await dbPromise.query(
      "INSERT INTO tipe_surat (buku_kode, kode, nama) VALUES (?, ?, ?)",
      [buku_kode, kode, nama],
    );

    return result.insertId;
  },

  // UPDATE
  update: async (id, data) => {
    const { buku_kode, kode, nama } = data;

    await dbPromise.query(
      "UPDATE tipe_surat SET buku_kode = ?, kode = ?, nama = ? WHERE id = ?",
      [buku_kode, kode, nama, id],
    );
  },

  // DELETE
  delete: async (id) => {
    await dbPromise.query("DELETE FROM tipe_surat WHERE id = ?", [id]);
  },
};

module.exports = KodeTipe;
