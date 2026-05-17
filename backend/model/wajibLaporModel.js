const db = require("../db");

const dbPromise = db.promise();

const DESIRED_COLUMNS = [
  ["id", "INT NOT NULL AUTO_INCREMENT PRIMARY KEY"],
  ["nama", "VARCHAR(255) NOT NULL"],
  ["wilayah", "VARCHAR(255) DEFAULT NULL"],
  ["asal", "VARCHAR(255) DEFAULT NULL"],
  ["tempat_tinggal", "TEXT"],
  ["no_tlpn", "VARCHAR(50) DEFAULT NULL"],
  ["kegiatan_hari_ini", "TEXT"],
  ["foto", "VARCHAR(255) DEFAULT NULL"],
  ["created_at", "TIMESTAMP DEFAULT CURRENT_TIMESTAMP"],
  [
    "updated_at",
    "TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP",
  ],
];

const LEGACY_NULLABLE_COLUMNS = [
  ["kategori_klien", "VARCHAR(50) DEFAULT NULL"],
  ["jenis_kelamin", "VARCHAR(50) DEFAULT NULL"],
  ["nomor_sk", "VARCHAR(255) DEFAULT NULL"],
  ["tempat_bimbingan", "VARCHAR(255) DEFAULT NULL"],
  ["status_klien", "VARCHAR(255) DEFAULT NULL"],
  ["nomor_hp_penjamin", "VARCHAR(50) DEFAULT NULL"],
  ["nama_pk", "VARCHAR(255) DEFAULT NULL"],
];

const getColumnsMap = async () => {
  const [rows] = await dbPromise.query("SHOW COLUMNS FROM wajib_lapor");
  return new Map(rows.map((column) => [column.Field, column]));
};

const hasTable = async () => {
  const [rows] = await dbPromise.query("SHOW TABLES LIKE 'wajib_lapor'");
  return rows.length > 0;
};

const ensureTable = async () => {
  const columnSql = DESIRED_COLUMNS.map(([name, definition]) => `\`${name}\` ${definition}`).join(", ");
  await dbPromise.query(`CREATE TABLE IF NOT EXISTS wajib_lapor (${columnSql})`);
};

const ensureColumn = async (columnsMap, name, definition) => {
  if (!columnsMap.has(name)) {
    await dbPromise.query(`ALTER TABLE wajib_lapor ADD COLUMN \`${name}\` ${definition}`);
  }
};

const renameColumnIfNeeded = async (columnsMap, from, to, definition) => {
  if (columnsMap.has(from) && !columnsMap.has(to)) {
    await dbPromise.query(
      `ALTER TABLE wajib_lapor CHANGE COLUMN \`${from}\` \`${to}\` ${definition}`
    );
  }
};

const modifyColumnIfExists = async (columnsMap, name, definition) => {
  if (columnsMap.has(name)) {
    await dbPromise.query(`ALTER TABLE wajib_lapor MODIFY COLUMN \`${name}\` ${definition}`);
  }
};

const ensureSchema = async () => {
  if (!(await hasTable())) {
    await ensureTable();
    return;
  }

  let columnsMap = await getColumnsMap();

  await renameColumnIfNeeded(columnsMap, "nama_lengkap", "nama", "VARCHAR(255) NOT NULL");
  await renameColumnIfNeeded(columnsMap, "alamat_domisili", "tempat_tinggal", "TEXT");
  await renameColumnIfNeeded(columnsMap, "nomor_hp_klien", "no_tlpn", "VARCHAR(50) DEFAULT NULL");
  await renameColumnIfNeeded(columnsMap, "pertanyaan_keluhan", "kegiatan_hari_ini", "TEXT");

  columnsMap = await getColumnsMap();

  for (const [name, definition] of DESIRED_COLUMNS) {
    if (name === "id") continue;
    await ensureColumn(columnsMap, name, definition);
    columnsMap = await getColumnsMap();
  }

  for (const [name, definition] of LEGACY_NULLABLE_COLUMNS) {
    await modifyColumnIfExists(columnsMap, name, definition);
  }
};

module.exports = {
  ensureSchema,
};
