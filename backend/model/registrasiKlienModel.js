const db = require("../db");
const dbPromise = db.promise();

let ensureSchemaPromise = null;

const REGISTRASI_EXTRA_COLUMNS = [
  [
    "status_perkawinan",
    "ENUM('BELUM KAWIN','KAWIN','CERAI HIDUP','CERAI MATI') NOT NULL AFTER pekerjaan_semula",
  ],
  ["kewarganegaraan", "VARCHAR(128) NOT NULL AFTER status_perkawinan"],
  ["pekerjaan_terakhir", "VARCHAR(255) NOT NULL AFTER kewarganegaraan"],
  ["tinggi_badan", "VARCHAR(32) NOT NULL AFTER pekerjaan_terakhir"],
  ["berat_badan", "VARCHAR(32) NOT NULL AFTER tinggi_badan"],
  ["tanggal_lahir_ayah", "DATE NOT NULL AFTER nama_ayah"],
  ["pekerjaan_ayah", "VARCHAR(255) NOT NULL AFTER tanggal_lahir_ayah"],
  ["tempat_tinggal_ayah", "TEXT NOT NULL AFTER pekerjaan_ayah"],
  ["nama_ibu", "VARCHAR(255) NOT NULL AFTER tempat_tinggal_ayah"],
  ["tanggal_lahir_ibu", "DATE NOT NULL AFTER nama_ibu"],
  ["pekerjaan_ibu", "VARCHAR(255) NOT NULL AFTER tanggal_lahir_ibu"],
  ["tempat_tinggal_ibu", "TEXT NOT NULL AFTER pekerjaan_ibu"],
  ["nama_pasangan", "VARCHAR(255) NOT NULL AFTER tempat_tinggal_ibu"],
  ["tanggal_lahir_pasangan", "DATE NOT NULL AFTER nama_pasangan"],
  ["asal_pasangan", "VARCHAR(255) NOT NULL AFTER tanggal_lahir_pasangan"],
  ["nama_anak", "TEXT NOT NULL AFTER asal_pasangan"],
];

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

      // If status_perkawinan exists, safely migrate underscore values to space-separated and adjust enum
      if (existingColumns.has("status_perkawinan")) {
        try {
          // Temporarily widen column to VARCHAR to allow updates
          await dbPromise.query(
            "ALTER TABLE registrasi_klien_online MODIFY COLUMN status_perkawinan VARCHAR(128) NOT NULL",
          );

          // Replace underscores with spaces
          await dbPromise.query(
            "UPDATE registrasi_klien_online SET status_perkawinan = REPLACE(status_perkawinan, '_', ' ') WHERE status_perkawinan LIKE '%\\_%'",
          );

          // Convert column back to ENUM with space-separated values
          await dbPromise.query(
            "ALTER TABLE registrasi_klien_online MODIFY COLUMN status_perkawinan ENUM('BELUM KAWIN','KAWIN','CERAI HIDUP','CERAI MATI') NOT NULL",
          );
        } catch (err) {
          console.error('Failed migrating status_perkawinan in registrasi_klien_online:', err.message);
        }
      }

      for (const [column, definition] of REGISTRASI_EXTRA_COLUMNS) {
        if (!existingColumns.has(column)) {
          await dbPromise.query(
            `ALTER TABLE registrasi_klien_online ADD COLUMN ${column} ${definition}`,
          );
        }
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
      "status_perkawinan",
      "kewarganegaraan",
      "pekerjaan_terakhir",
      "tinggi_badan",
      "berat_badan",
      "kategori_klien",
      "jenis_kelamin",
      "agama",
      "alamat_lengkap",
      "nomor_hp_klien",
      "nama_ayah",
      "tanggal_lahir_ayah",
      "pekerjaan_ayah",
      "tempat_tinggal_ayah",
      "nama_ibu",
      "tanggal_lahir_ibu",
      "pekerjaan_ibu",
      "tempat_tinggal_ibu",
      "nama_pasangan",
      "tanggal_lahir_pasangan",
      "asal_pasangan",
      "nama_anak",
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
