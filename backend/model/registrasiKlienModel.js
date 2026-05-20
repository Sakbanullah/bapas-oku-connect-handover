const db = require("../db");
const dbPromise = db.promise();

let ensureSchemaPromise = null;

const ensureSchema = async () => {
  if (!ensureSchemaPromise) {
    ensureSchemaPromise = (async () => {
      const [rows] = await dbPromise.query(
        `
          SELECT COLUMN_NAME
          FROM INFORMATION_SCHEMA.COLUMNS
          WHERE TABLE_SCHEMA = DATABASE()
            AND TABLE_NAME = 'registrasi_klien_online'
        `,
      );

      const existingColumns = new Set(rows.map((row) => row.COLUMN_NAME));

      if (!existingColumns.has("alamat_lengkap")) {
        await dbPromise.query(
          "ALTER TABLE registrasi_klien_online ADD COLUMN alamat_lengkap TEXT NULL AFTER agama",
        );
      }

      const legacyAlamatColumns = ["kelurahan", "kecamatan", "kabupaten"].filter((column) =>
        existingColumns.has(column),
      );

      if (legacyAlamatColumns.length > 0) {
        await dbPromise.query(`
          UPDATE registrasi_klien_online
          SET alamat_lengkap = TRIM(CONCAT_WS(', ', kelurahan, kecamatan, kabupaten))
          WHERE (alamat_lengkap IS NULL OR alamat_lengkap = '')
        `);

        for (const legacyColumn of legacyAlamatColumns) {
          await dbPromise.query(
            `ALTER TABLE registrasi_klien_online DROP COLUMN ${legacyColumn}`,
          );
        }
      }
    })().catch((error) => {
      ensureSchemaPromise = null;
      throw error;
    });
  }

  await ensureSchemaPromise;
};

const RegistrasiKlien = {
  ensureSchema,

  getAll: async () => {
    await ensureSchema();

    const [rows] = await dbPromise.query(
      "SELECT * FROM registrasi_klien_online ORDER BY created_at DESC",
    );
    return rows;
  },

  getById: async (id) => {
    await ensureSchema();

    const [rows] = await dbPromise.query(
      "SELECT * FROM registrasi_klien_online WHERE id = ? LIMIT 1",
      [id],
    );
    return rows[0];
  },

  create: async (data) => {
    await ensureSchema();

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
      "alamat_lengkap",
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
