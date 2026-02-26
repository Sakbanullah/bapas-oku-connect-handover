const db = require("../db");

const Berita = {
  getAll: (callback) => {
    db.query("SELECT * FROM berita ORDER BY tanggal DESC", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM berita WHERE id = ?", [id], callback);
  },

  create: (data, callback) => {
    const { judul, isi, tanggal, gambar, createdBy } = data;
    db.query(
      "INSERT INTO berita (judul, isi, tanggal, gambar, createdBy) VALUES (?, ?, ?, ?, ?)",
      [judul, isi, tanggal, gambar, createdBy],
      callback
    );
  },

  update: (id, data, callback) => {
    const { judul, isi, tanggal, gambar } = data;
    db.query(
      "UPDATE berita SET judul=?, isi=?, tanggal=?, gambar=? WHERE id=?",
      [judul, isi, tanggal, gambar, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM berita WHERE id=?", [id], callback);
  },
};

module.exports = Berita;
