const db = require("../db");

const SuratMasuk = {
  getAll: (callback) => {
    db.query("SELECT * FROM surat_masuk ORDER BY tanggal DESC, id DESC", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM surat_masuk WHERE id = ?", [id], callback);
  },

  create: (data, callback) => {
    const { tanggal, nomorSurat, suratDari, perihal, fileName, filePath } =
      data;
    db.query(
      "INSERT INTO surat_masuk (tanggal, nomor_surat, surat_dari, perihal, file_name, file_path) VALUES (?, ?, ?, ?, ?, ?)",
      [tanggal, nomorSurat, suratDari, perihal, fileName, filePath],
      callback,
    );
  },

  update: (id, data, callback) => {
    const { tanggal, nomorSurat, suratDari, perihal, fileName, filePath } =
      data;
    db.query(
      "UPDATE surat_masuk SET tanggal=?, nomor_surat=?, surat_dari=?, perihal=?, file_name=?, file_path=? WHERE id=?",
      [tanggal, nomorSurat, suratDari, perihal, fileName, filePath, id],
      callback,
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM surat_masuk WHERE id=?", [id], callback);
  },
};

module.exports = SuratMasuk;
