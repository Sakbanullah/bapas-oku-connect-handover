const db = require("../db");
<<<<<<< HEAD

const KodeTipe = {
  getAll: (callback) => {
    db.query("SELECT * FROM kode_tipe ORDER BY bukuId, kode", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM kode_tipe WHERE id = ?", [id], callback);
  },

  getByBukuId: (bukuId, callback) => {
    db.query("SELECT * FROM kode_tipe WHERE bukuId = ? ORDER BY kode", [bukuId], callback);
  },

  create: (data, callback) => {
    const { bukuId, kode, nama } = data;
    db.query(
      "INSERT INTO kode_tipe (bukuId, kode, nama) VALUES (?, ?, ?)",
      [bukuId, kode, nama],
      callback
    );
  },

  update: (id, data, callback) => {
    const { bukuId, kode, nama } = data;
    db.query(
      "UPDATE kode_tipe SET bukuId=?, kode=?, nama=? WHERE id=?",
      [bukuId, kode, nama, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM kode_tipe WHERE id=?", [id], callback);
=======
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
>>>>>>> a4c1ddff00adaf8396036bfd7452f9526a918166
  },
};

module.exports = KodeTipe;
