const db = require("../db");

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
  },
};

module.exports = KodeTipe;
