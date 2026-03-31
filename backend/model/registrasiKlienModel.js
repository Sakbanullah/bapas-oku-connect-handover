const db = require("../db");
const dbPromise = db.promise();

const RegistrasiKlien = {
  getAll: async () => {
    const [rows] = await dbPromise.query(
      "SELECT * FROM registrasi_klien_online ORDER BY created_at DESC",
    );
    return rows;
  },

  getById: async (id) => {
    const [rows] = await dbPromise.query(
      "SELECT * FROM registrasi_klien_online WHERE id = ? LIMIT 1",
      [id],
    );
    return rows[0];
  },

  create: async (data) => {
    const columns = [
      "email",
      "tanggal_diterima",
      "nama_lengkap",
      "residivis",
      "tempat_lahir",
      "tanggal_lahir",
      "pendidikan",
      "pekerjaan_semula",
      "kategori_klien",
      "jenis_kelamin",
      "agama",
      "kelurahan",
      "kecamatan",
      "kabupaten",
      "nomor_hp_klien",
      "nama_ayah",
      "nomor_hp_penjamin",
      "nomor_register",
      "nomor_sk",
      "tanggal_sk",
      "upt_asal",
      "masa_pembimbingan",
      "tanggal_pembimbingan_awal",
      "tanggal_pembimbingan_lanjutan",
      "tanggal_pembimbingan_akhir",
      "perkara",
      "masa_pidana",
      "tanggal_ditahan",
      "dua_per_tiga_mp",
      "ekspirasi",
      "jenis_laporan",
      "nama_pk",
      "foto_tampak_depan",
      "foto_tampak_kanan",
      "foto_tampak_kiri",
      "foto_ciri_khusus",
      "foto_cacat_tubuh",
      "keterangan_lain",
    ];

    const values = columns.map((column) =>
      data[column] !== undefined && data[column] !== "" ? data[column] : null,
    );

    const placeholders = columns.map(() => "?").join(", ");
    const sql = `INSERT INTO registrasi_klien_online (${columns.join(
      ", ",
    )}) VALUES (${placeholders})`;

    const [result] = await dbPromise.query(sql, values);
    return result.insertId;
  },
};

module.exports = RegistrasiKlien;
