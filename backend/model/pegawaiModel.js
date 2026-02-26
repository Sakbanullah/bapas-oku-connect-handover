const db = require("../db");

const Pegawai = {
  getAll: (callback) => {
    db.query("SELECT * FROM pegawai ORDER BY nama", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM pegawai WHERE id = ?", [id], callback);
  },

  getByKategori: (kategori, callback) => {
    db.query("SELECT * FROM pegawai WHERE kategori = ? ORDER BY nama", [kategori], callback);
  },

  create: (data, callback) => {
    const { nama, jabatan, kategori } = data;
    db.query(
      "INSERT INTO pegawai (nama, jabatan, kategori) VALUES (?, ?, ?)",
      [nama, jabatan, kategori],
      callback
    );
  },

  update: (id, data, callback) => {
    const { nama, jabatan, kategori } = data;
    db.query(
      "UPDATE pegawai SET nama=?, jabatan=?, kategori=? WHERE id=?",
      [nama, jabatan, kategori, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM pegawai WHERE id=?", [id], callback);
  },
};

module.exports = Pegawai;
