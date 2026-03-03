const db = require("../db");

const SuratMasuk = {
  getAll: (callback) => {
    db.query("SELECT * FROM surat_masuk ORDER BY tanggal DESC", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM surat_masuk WHERE id = ?", [id], callback);
  },

  create: (data, callback) => {
    const { tanggal, nomorSurat, suratDari, perihal, bukuId, fileName, filePath } = data;
    db.query(
      "INSERT INTO surat_masuk (tanggal, nomorSurat, suratDari, perihal, bukuId, fileName, filePath) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [tanggal, nomorSurat, suratDari, perihal, bukuId || null, fileName || null, filePath || null],
      callback,
    );
  },

  update: (id, data, callback) => {
    const { tanggal, nomorSurat, suratDari, perihal, fileName, filePath } =
      data;
    db.query(
      "UPDATE surat_masuk SET tanggal=?, nomorSurat=?, suratDari=?, perihal=?, fileName=?, filePath=? WHERE id=?",
      [tanggal, nomorSurat, suratDari, perihal, fileName, filePath, id],
      callback,
    );
  },

  delete: (id, callback) => {
    db.query("DELETE FROM surat_masuk WHERE id=?", [id], callback);
  },
};

module.exports = SuratMasuk;
