const db = require("../db");
const dbPromise = db.promise();

const Pegawai = {
  getAll: async (kategori) => {
    if (kategori) {
      const [rows] = await dbPromise.query(
        "SELECT * FROM pegawai WHERE LOWER(kategori) = LOWER(?) ORDER BY id DESC",
        [kategori],
      );
      return rows;
    }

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
      nip,
      jabatan,
      kategori,
      foto,
      zipFileName,
      zipFilePath,
    } = data;

    const [result] = await dbPromise.query(
      `INSERT INTO pegawai
        (nama, nip, jabatan, kategori, foto, zip_file_name, zip_file_path, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        nama,
        nip || null,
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
    if (data.nip !== undefined) {
      fields.push("nip = ?");
      values.push(data.nip);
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
  },
};

module.exports = Pegawai;
