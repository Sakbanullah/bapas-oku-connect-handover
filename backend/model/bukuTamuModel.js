const db = require("../db");

const dbPromise = db.promise();

const isMissingTable = (err) => err?.code === "ER_NO_SUCH_TABLE";

let ensureTablePromise = null;
const ensureTable = async () => {
  if (!ensureTablePromise) {
    ensureTablePromise = dbPromise.query(
      `CREATE TABLE IF NOT EXISTS buku_tamu (
        id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        nama_lengkap VARCHAR(255) NOT NULL,
        alamat TEXT NOT NULL,
        keperluan ENUM('Registrasi Klien Bebas', 'Wajib Lapor', 'Konsultasi Litmas (Penjamin)', 'Lainnya') NOT NULL,
        keperluan_lainnya VARCHAR(255) DEFAULT NULL,
        program ENUM('PB', 'CB', 'CMB', 'PiB', 'AKOT', 'Lainnya') NOT NULL,
        program_lainnya VARCHAR(255) DEFAULT NULL,
        nama_petugas VARCHAR(255) NOT NULL,
        no_handphone VARCHAR(32) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )`,
    ).catch((error) => {
      ensureTablePromise = null;
      throw error;
    });
  }

  await ensureTablePromise;
};

const runWithTable = async (fn) => {
  try {
    return await fn();
  } catch (err) {
    if (!isMissingTable(err)) {
      throw err;
    }

    await ensureTable();
    return await fn();
  }
};

const normalizePayload = (data = {}) => {
  const keperluan = String(data.keperluan || "").trim();
  const program = String(data.program || "").trim();
  const keperluanLainnya = String(data.keperluan_lainnya || "").trim();
  const programLainnya = String(data.program_lainnya || "").trim();

  return {
    nama_lengkap: String(data.nama_lengkap || "").trim(),
    alamat: String(data.alamat || "").trim(),
    keperluan,
    keperluan_lainnya: keperluan === "Lainnya" ? keperluanLainnya || null : null,
    program,
    program_lainnya: program === "Lainnya" ? programLainnya || null : null,
    nama_petugas: String(data.nama_petugas || "").trim(),
    no_handphone: String(data.no_handphone || "").trim(),
  };
};

const BukuTamu = {
  ensureTable,

  getAll: async () =>
    runWithTable(async () => {
      const [rows] = await dbPromise.query(`SELECT * FROM buku_tamu ORDER BY id DESC`);
      return rows;
    }),

  create: async (data) =>
    runWithTable(async () => {
      const payload = normalizePayload(data);
      const [result] = await dbPromise.query(`INSERT INTO buku_tamu SET ?`, payload);
      return result.insertId;
    }),

  getById: async (id) =>
    runWithTable(async () => {
      const [rows] = await dbPromise.query(`SELECT * FROM buku_tamu WHERE id = ? LIMIT 1`, [id]);
      return rows[0];
    }),

  delete: async (id) =>
    runWithTable(async () => {
      await dbPromise.query(`DELETE FROM buku_tamu WHERE id = ?`, [id]);
    }),
};

module.exports = BukuTamu;
