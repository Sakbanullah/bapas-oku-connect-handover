const db = require("../db");

// GET all
const getAllBukuSurat = (callback) => {
  db.query("SELECT * FROM buku_surat ORDER BY id DESC", (err, results) => {
    if (err) return callback(err);
    callback(null, results);
  });
};

// GET by ID
const getBukuSuratById = (id, callback) => {
  db.query("SELECT * FROM buku_surat WHERE id = ?", [id], (err, results) => {
    if (err) return callback(err);
    callback(null, results[0]);
  });
};

// CREATE
const createBukuSurat = ({ kode, nama }, callback) => {
  db.query(
    "INSERT INTO buku_surat (kode, nama) VALUES (?, ?)",
    [kode, nama],
    (err, result) => {
      if (err) return callback(err);
      callback(null, { id: result.insertId, kode, nama });
    },
  );
};

// UPDATE
const updateBukuSurat = (id, { kode, nama }, callback) => {
  db.query(
    "UPDATE buku_surat SET kode = ?, nama = ? WHERE id = ?",
    [kode, nama, id],
    (err) => {
      if (err) return callback(err);
      callback(null, { id, kode, nama });
    },
  );
};

// DELETE
const deleteBukuSurat = (id, callback) => {
  db.query("DELETE FROM buku_surat WHERE id = ?", [id], (err) => {
    if (err) return callback(err);
    callback(null, { id });
  });
};

module.exports = {
  getAllBukuSurat,
  getBukuSuratById,
  createBukuSurat,
  updateBukuSurat,
  deleteBukuSurat,
};
