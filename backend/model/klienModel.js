const db = require("../db");

const dbPromise = db.promise();

const KLIEN_TABLE_COLUMNS = [
  ["source_registrasi_id", "INT DEFAULT NULL"],
  ["accepted_by", "VARCHAR(255) DEFAULT NULL"],
  ["accepted_at", "DATETIME DEFAULT NULL"],
  ["email", "VARCHAR(192) DEFAULT NULL"],
  ["tanggal_diterima", "DATE DEFAULT NULL"],
  ["nama", "VARCHAR(255) DEFAULT NULL"],
  ["residivis", "ENUM('YA','TIDAK') DEFAULT 'TIDAK'"],
  ["tempat_lahir", "VARCHAR(255) DEFAULT NULL"],
  ["tanggal_lahir", "DATE DEFAULT NULL"],
  ["pendidikan", "VARCHAR(128) DEFAULT NULL"],
  ["pekerjaan_semula", "VARCHAR(255) DEFAULT NULL"],
  [
    "status_perkawinan",
    "ENUM('BELUM KAWIN','KAWIN','CERAI HIDUP','CERAI MATI') DEFAULT NULL",
  ],
  ["kewarganegaraan", "VARCHAR(128) DEFAULT NULL"],
  ["pekerjaan_terakhir", "VARCHAR(255) DEFAULT NULL"],
  ["tinggi_badan", "VARCHAR(32) DEFAULT NULL"],
  ["berat_badan", "VARCHAR(32) DEFAULT NULL"],
  ["jenis_kelamin", "ENUM('L','P') DEFAULT 'L'"],
  ["type", "ENUM('BKD','BKA') DEFAULT 'BKD'"],
  [
    "agama",
    "ENUM('ISLAM','KRISTEN_PROTESTAN','KATOLIK','HINDU','BUDHA') DEFAULT NULL",
  ],
  ["alamat_lengkap", "TEXT"],
  ["nomor_hp_klien", "VARCHAR(32) DEFAULT NULL"],
  ["nama_ayah", "VARCHAR(255) DEFAULT NULL"],
  ["tanggal_lahir_ayah", "DATE DEFAULT NULL"],
  ["pekerjaan_ayah", "VARCHAR(255) DEFAULT NULL"],
  ["tempat_tinggal_ayah", "TEXT"],
  ["nama_ibu", "VARCHAR(255) DEFAULT NULL"],
  ["tanggal_lahir_ibu", "DATE DEFAULT NULL"],
  ["pekerjaan_ibu", "VARCHAR(255) DEFAULT NULL"],
  ["tempat_tinggal_ibu", "TEXT"],
  ["nama_pasangan", "VARCHAR(255) DEFAULT NULL"],
  ["tanggal_lahir_pasangan", "DATE DEFAULT NULL"],
  ["asal_pasangan", "VARCHAR(255) DEFAULT NULL"],
  ["nama_anak", "TEXT"],
  ["nomor_hp_penjamin", "VARCHAR(32) DEFAULT NULL"],
  ["nomor_register", "VARCHAR(64) DEFAULT NULL"],
  ["nomor_sk", "VARCHAR(64) DEFAULT NULL"],
  ["tanggal_sk", "DATE DEFAULT NULL"],
  [
    "upt_asal",
    "ENUM('LAPAS KELAS II B MUARA DUA','LAPAS KELAS II B MARTAPURA','RUTAN KELAS II BATURAJA') DEFAULT NULL",
  ],
  ["masa_pembimbingan", "ENUM('AWAL','LANJUTAN','PENGAKHIRAN') DEFAULT NULL"],
  ["tanggal_pembimbingan_awal", "DATE DEFAULT NULL"],
  ["tanggal_pembimbingan_lanjutan", "DATE DEFAULT NULL"],
  ["tanggal_pembimbingan_akhir", "DATE DEFAULT NULL"],
  ["perkara", "VARCHAR(255) DEFAULT NULL"],
  ["tindak_pidana", "VARCHAR(255) DEFAULT NULL"],
  ["masa_pidana", "VARCHAR(128) DEFAULT NULL"],
  ["lama_pidana", "VARCHAR(128) DEFAULT NULL"],
  ["tanggal_ditahan", "DATE DEFAULT NULL"],
  ["dua_per_tiga_mp", "VARCHAR(64) DEFAULT NULL"],
  ["ekspirasi", "DATE DEFAULT NULL"],
  ["ekspirasi_akhir", "DATE DEFAULT NULL"],
  [
    "jenis_laporan",
    "ENUM('ASIMILAI','ASMILIASI RUMAH','PB','CMB','CB') DEFAULT NULL",
  ],
  ["program", "VARCHAR(255) DEFAULT NULL"],
  ["nama_pk", "VARCHAR(255) DEFAULT NULL"],
  ["foto_tampak_depan", "VARCHAR(255) DEFAULT NULL"],
  ["foto_tampak_kanan", "VARCHAR(255) DEFAULT NULL"],
  ["foto_tampak_kiri", "VARCHAR(255) DEFAULT NULL"],
  ["foto_ciri_khusus", "VARCHAR(255) DEFAULT NULL"],
  ["foto_cacat_tubuh", "VARCHAR(255) DEFAULT NULL"],
  ["keterangan_lain", "TEXT"],
  ["keterangan", "TEXT"],
  [
    "updated_at",
    "DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP",
  ],
];

const FIELD_MAPPINGS = [
  { column: "source_registrasi_id", keys: ["source_registrasi_id", "sourceRegistrasiId"] },
  { column: "accepted_by", keys: ["accepted_by", "acceptedBy"] },
  { column: "accepted_at", keys: ["accepted_at", "acceptedAt"] },
  { column: "email", keys: ["email"] },
  { column: "tanggal_diterima", keys: ["tanggal_diterima", "tanggalDiterima"] },
  { column: "nama", keys: ["nama", "nama_lengkap", "namaLengkap"] },
  { column: "residivis", keys: ["residivis"] },
  { column: "tempat_lahir", keys: ["tempat_lahir", "tempatLahir"] },
  { column: "tanggal_lahir", keys: ["tanggal_lahir", "tanggalLahir"] },
  { column: "pendidikan", keys: ["pendidikan"] },
  { column: "pekerjaan_semula", keys: ["pekerjaan_semula", "pekerjaanSemula"] },
  { column: "status_perkawinan", keys: ["status_perkawinan", "statusPerkawinan"] },
  { column: "kewarganegaraan", keys: ["kewarganegaraan"] },
  { column: "pekerjaan_terakhir", keys: ["pekerjaan_terakhir", "pekerjaanTerakhir"] },
  { column: "tinggi_badan", keys: ["tinggi_badan", "tinggiBadan"] },
  { column: "berat_badan", keys: ["berat_badan", "beratBadan"] },
  {
    column: "type",
    keys: ["type", "kategori_klien", "kategoriKlien"],
    transform: (value) => {
      const normalized = String(value || "").trim().toUpperCase();

      if (normalized === "DEWASA") return "BKD";
      if (normalized === "ANAK") return "BKA";
      if (normalized === "BKD" || normalized === "BKA") return normalized;

      return value;
    },
  },
  {
    column: "jenis_kelamin",
    keys: ["jenis_kelamin", "jenisKelamin"],
    transform: (value) => {
      const normalized = String(value || "").trim().toUpperCase();

      if (normalized === "LAKI-LAKI") return "L";
      if (normalized === "PEREMPUAN") return "P";
      if (normalized === "L" || normalized === "P") return normalized;

      return value;
    },
  },
  { column: "agama", keys: ["agama"] },
  {
    column: "alamat_lengkap",
    keys: ["alamat_lengkap", "alamatLengkap", "alamat"],
    transform: (value, data) => {
      if (String(value || "").trim()) {
        return value;
      }

      const legacyParts = [data.kelurahan, data.kecamatan, data.kabupaten]
        .map((part) => String(part || "").trim())
        .filter(Boolean);

      return legacyParts.join(", ");
    },
  },
  { column: "nomor_hp_klien", keys: ["nomor_hp_klien", "nomorHpKlien"] },
  { column: "nama_ayah", keys: ["nama_ayah", "namaAyah"] },
  { column: "tanggal_lahir_ayah", keys: ["tanggal_lahir_ayah", "tanggalLahirAyah"] },
  { column: "pekerjaan_ayah", keys: ["pekerjaan_ayah", "pekerjaanAyah"] },
  { column: "tempat_tinggal_ayah", keys: ["tempat_tinggal_ayah", "tempatTinggalAyah"] },
  { column: "nama_ibu", keys: ["nama_ibu", "namaIbu"] },
  { column: "tanggal_lahir_ibu", keys: ["tanggal_lahir_ibu", "tanggalLahirIbu"] },
  { column: "pekerjaan_ibu", keys: ["pekerjaan_ibu", "pekerjaanIbu"] },
  { column: "tempat_tinggal_ibu", keys: ["tempat_tinggal_ibu", "tempatTinggalIbu"] },
  { column: "nama_pasangan", keys: ["nama_pasangan", "namaPasangan"] },
  { column: "tanggal_lahir_pasangan", keys: ["tanggal_lahir_pasangan", "tanggalLahirPasangan"] },
  { column: "asal_pasangan", keys: ["asal_pasangan", "asalPasangan"] },
  { column: "nama_anak", keys: ["nama_anak", "namaAnak"] },
  {
    column: "nomor_hp_penjamin",
    keys: ["nomor_hp_penjamin", "nomorHpPenjamin"],
  },
  { column: "nomor_register", keys: ["nomor_register", "nomorRegister"] },
  { column: "nomor_sk", keys: ["nomor_sk", "nomorSk"] },
  { column: "tanggal_sk", keys: ["tanggal_sk", "tanggalSk"] },
  { column: "upt_asal", keys: ["upt_asal", "uptAsal"] },
  {
    column: "masa_pembimbingan",
    keys: ["masa_pembimbingan", "masaPembimbingan"],
  },
  {
    column: "tanggal_pembimbingan_awal",
    keys: ["tanggal_pembimbingan_awal", "tanggalPembimbinganAwal"],
  },
  {
    column: "tanggal_pembimbingan_lanjutan",
    keys: ["tanggal_pembimbingan_lanjutan", "tanggalPembimbinganLanjutan"],
  },
  {
    column: "tanggal_pembimbingan_akhir",
    keys: ["tanggal_pembimbingan_akhir", "tanggalPembimbinganAkhir"],
  },
  { column: "perkara", keys: ["perkara", "tindakPidana", "tindak_pidana"] },
  {
    column: "tindak_pidana",
    keys: ["tindakPidana", "tindak_pidana", "perkara"],
  },
  { column: "masa_pidana", keys: ["masa_pidana", "masaPidana", "lamaPidana", "lama_pidana"] },
  {
    column: "lama_pidana",
    keys: ["lamaPidana", "lama_pidana", "masa_pidana", "masaPidana"],
  },
  { column: "tanggal_ditahan", keys: ["tanggal_ditahan", "tanggalDitahan"] },
  { column: "dua_per_tiga_mp", keys: ["dua_per_tiga_mp", "duaPerTigaMp"] },
  { column: "ekspirasi", keys: ["ekspirasi", "ekspirasiAkhir", "ekspirasi_akhir"] },
  {
    column: "ekspirasi_akhir",
    keys: ["ekspirasiAkhir", "ekspirasi_akhir", "ekspirasi"],
  },
  { column: "jenis_laporan", keys: ["jenis_laporan", "jenisLaporan", "program"] },
  { column: "program", keys: ["program", "jenis_laporan", "jenisLaporan"] },
  { column: "nama_pk", keys: ["nama_pk", "namaPk"] },
  { column: "foto_tampak_depan", keys: ["foto_tampak_depan", "fotoTampakDepan"] },
  { column: "foto_tampak_kanan", keys: ["foto_tampak_kanan", "fotoTampakKanan"] },
  { column: "foto_tampak_kiri", keys: ["foto_tampak_kiri", "fotoTampakKiri"] },
  { column: "foto_ciri_khusus", keys: ["foto_ciri_khusus", "fotoCiriKhusus"] },
  { column: "foto_cacat_tubuh", keys: ["foto_cacat_tubuh", "fotoCacatTubuh"] },
  { column: "keterangan_lain", keys: ["keterangan_lain", "keteranganLain", "keterangan"] },
  { column: "keterangan", keys: ["keterangan", "keterangan_lain", "keteranganLain"] },
];

let ensureSchemaPromise = null;

const normalizeValue = (value) => {
  if (value === undefined) return undefined;
  if (value === "") return null;
  return value;
};

const getFirstDefinedValue = (data, keys) => {
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(data, key) && data[key] !== undefined) {
      return data[key];
    }
  }

  return undefined;
};

const buildPayload = (data = {}) =>
  FIELD_MAPPINGS.reduce((payload, mapping) => {
    const rawValue = getFirstDefinedValue(data, mapping.keys);

    if (rawValue === undefined) {
      return payload;
    }

    const transformedValue = mapping.transform
      ? mapping.transform(rawValue, data)
      : rawValue;

    payload[mapping.column] = normalizeValue(transformedValue);
    return payload;
  }, {});

const ensureSchema = async () => {
  if (!ensureSchemaPromise) {
    ensureSchemaPromise = (async () => {
      const [rows] = await dbPromise.query(
        `
          SELECT COLUMN_NAME
          FROM INFORMATION_SCHEMA.COLUMNS
          WHERE TABLE_SCHEMA = DATABASE()
            AND TABLE_NAME = 'klien'
        `,
      );

      const existingColumns = new Set(rows.map((row) => row.COLUMN_NAME));

      // If status_perkawinan exists, safely migrate underscore values to space-separated
      // Steps: 1) Temporarily make column VARCHAR to allow updates, 2) replace underscores, 3) convert back to ENUM with desired values
      if (existingColumns.has("status_perkawinan")) {
        try {
          // Temporarily widen column to VARCHAR to accept updated values
          await dbPromise.query(
            "ALTER TABLE klien MODIFY COLUMN status_perkawinan VARCHAR(128) DEFAULT NULL",
          );

          // Replace underscores with spaces
          await dbPromise.query(
            "UPDATE klien SET status_perkawinan = REPLACE(status_perkawinan, '_', ' ') WHERE status_perkawinan LIKE '%\\_%'",
          );

          // Convert column back to ENUM with space-separated values
          await dbPromise.query(
            "ALTER TABLE klien MODIFY COLUMN status_perkawinan ENUM('BELUM KAWIN','KAWIN','CERAI HIDUP','CERAI MATI') DEFAULT NULL",
          );
        } catch (err) {
          console.error('Failed migrating status_perkawinan values in klien table:', err.message);
        }
      }

      for (const [column, definition] of KLIEN_TABLE_COLUMNS) {
        if (existingColumns.has(column)) {
          continue;
        }

        await dbPromise.query(`ALTER TABLE klien ADD COLUMN ${column} ${definition}`);
      }

      const legacyAlamatColumns = ["kelurahan", "kecamatan", "kabupaten"].filter((column) =>
        existingColumns.has(column),
      );

      if (!existingColumns.has("alamat_lengkap")) {
        await dbPromise.query("ALTER TABLE klien ADD COLUMN alamat_lengkap TEXT");
      }

      if (legacyAlamatColumns.length > 0) {
        await dbPromise.query(`
          UPDATE klien
          SET alamat_lengkap = TRIM(CONCAT_WS(', ', kelurahan, kecamatan, kabupaten))
          WHERE (alamat_lengkap IS NULL OR alamat_lengkap = '')
        `);

        for (const legacyColumn of legacyAlamatColumns) {
          await dbPromise.query(`ALTER TABLE klien DROP COLUMN ${legacyColumn}`);
        }
      }
    })().catch((error) => {
      ensureSchemaPromise = null;
      throw error;
    });
  }

  await ensureSchemaPromise;
};

const Klien = {
  ensureSchema,

  getAll: async () => {
    await ensureSchema();

    const [rows] = await dbPromise.query(`
      SELECT k.*, 
      (SELECT COUNT(*) FROM wajib_lapor_history h WHERE h.client_id = k.id) as wajib_lapor_done 
      FROM klien k 
      ORDER BY k.id DESC
    `);
    return rows;
  },

  getById: async (id) => {
    await ensureSchema();

    const [rows] = await dbPromise.query(
      `SELECT k.*, 
       (SELECT COUNT(*) FROM wajib_lapor_history h WHERE h.client_id = k.id) as wajib_lapor_done 
       FROM klien k WHERE k.id = ? LIMIT 1`,
      [id],
    );
    return rows[0];
  },

  create: async (data) => {
    await ensureSchema();

    const payload = buildPayload(data);
    const columns = Object.keys(payload);

    if (columns.length === 0) {
      throw new Error("Data klien kosong");
    }

    const [result] = await dbPromise.query(
      `INSERT INTO klien (${columns.join(", ")}, created_at) VALUES (${columns
        .map(() => "?")
        .join(", ")}, NOW())`,
      [...columns.map((column) => payload[column])],
    );

    return result.insertId;
  },

  update: async (id, data) => {
    await ensureSchema();

    const payload = buildPayload(data);
    const columns = Object.keys(payload);

    if (columns.length === 0) return;

    await dbPromise.query(
      `UPDATE klien SET ${columns.map((column) => `${column} = ?`).join(", ")} WHERE id = ?`,
      [...columns.map((column) => payload[column]), id],
    );
  },

  delete: async (id) => {
    await ensureSchema();

    const [result] = await dbPromise.query("DELETE FROM klien WHERE id = ?", [id]);

    return {
      deletedKlien: result.affectedRows || 0,
    };
  },
};

module.exports = Klien;
