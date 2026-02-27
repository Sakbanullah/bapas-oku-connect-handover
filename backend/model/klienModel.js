const db = require("../db");

const Klien = {
  getAll: (callback) => {
    db.query("SELECT * FROM klien ORDER BY tanggalMasuk DESC", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM klien WHERE id = ?", [id], callback);
  },

  getByType: (type, callback) => {
    db.query("SELECT * FROM klien WHERE type = ? ORDER BY tanggalMasuk DESC", [type], callback);
  },

  create: (data, callback) => {
    const { nama, type, perkara, tanggalMasuk } = data;
    db.query(
      "INSERT INTO klien (nama, type, perkara, tanggalMasuk) VALUES (?, ?, ?, ?)",
      [nama, type, perkara, tanggalMasuk],
      callback
    );
  },

  update: (id, data, callback) => {
    const { nama, type, perkara, tanggalMasuk } = data;
    db.query(
      "UPDATE klien SET nama=?, type=?, perkara=?, tanggalMasuk=? WHERE id=?",
      [nama, type, perkara, tanggalMasuk, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM klien WHERE id=?", [id], callback);
  },
};

module.exports = Klien;
