const db = require("../db");
<<<<<<< HEAD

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
=======
const dbPromise = db.promise();

const Pegawai = {
  getAll: async () => {
    const [rows] = await dbPromise.query("SELECT * FROM pegawai ORDER BY id DESC");
    return rows;
  },

  getById: async (id) => {
    const [rows] = await dbPromise.query(
      "SELECT * FROM pegawai WHERE id = ? LIMIT 1",
      [id],
    );
    return rows[0];
  },

  create: async (data) => {
    const {
      nama,
      jabatan,
      kategori,
      foto,
      zipFileName,
      zipFilePath,
    } = data;

    const [result] = await dbPromise.query(
      `INSERT INTO pegawai
        (nama, jabatan, kategori, foto, zip_file_name, zip_file_path, created_at)
        VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [
        nama,
        jabatan,
        kategori,
        foto || null,
        zipFileName || null,
        zipFilePath || null,
      ],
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
    if (data.jabatan !== undefined) {
      fields.push("jabatan = ?");
      values.push(data.jabatan);
    }
    if (data.kategori !== undefined) {
      fields.push("kategori = ?");
      values.push(data.kategori);
    }
    if (data.foto !== undefined) {
      fields.push("foto = ?");
      values.push(data.foto);
    }
    if (data.zipFileName !== undefined) {
      fields.push("zip_file_name = ?");
      values.push(data.zipFileName);
    }
    if (data.zipFilePath !== undefined) {
      fields.push("zip_file_path = ?");
      values.push(data.zipFilePath);
    }

    if (fields.length === 0) {
      return;
    }

    values.push(id);
    const sql = `UPDATE pegawai SET ${fields.join(", ")} WHERE id = ?`;
    await dbPromise.query(sql, values);
  },

  delete: async (id) => {
    await dbPromise.query("DELETE FROM pegawai WHERE id = ?", [id]);
>>>>>>> a4c1ddff00adaf8396036bfd7452f9526a918166
  },
};

module.exports = Pegawai;
