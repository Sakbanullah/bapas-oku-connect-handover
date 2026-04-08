const db = require("../db");
const dbPromise = db.promise();
const ACCEPTED_REGISTRATION_TABLE = "registrasi_klien_diterima";

const Klien = {
  getAll: async () => {
    const [rows] = await dbPromise.query(
      "SELECT id, nama, jenis_kelamin, type, tindak_pidana, program, lama_pidana, ekspirasi_akhir, kelurahan, kecamatan, kabupaten, keterangan FROM klien ORDER BY id DESC",
    );
    return rows;
  },

  getById: async (id) => {
    const [rows] = await dbPromise.query(
      "SELECT * FROM klien WHERE id = ? LIMIT 1",
      [id],
    );
    return rows[0];
  },

  create: async (data) => {
    const {
      nama,
      jenisKelamin,
      type,
      tindakPidana,
      program,
      lamaPidana,
      ekspirasiAkhir,
      kelurahan,
      kecamatan,
      kabupaten,
      keterangan,
    } = data;

    const [result] = await dbPromise.query(
      `INSERT INTO klien 
       (nama, jenis_kelamin, type, tindak_pidana, program, lama_pidana, ekspirasi_akhir, kelurahan, kecamatan, kabupaten, keterangan, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        nama,
        jenisKelamin,
        type,
        tindakPidana,
        program,
        lamaPidana,
        ekspirasiAkhir,
        kelurahan,
        kecamatan,
        kabupaten,
        keterangan,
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
    if (data.jenisKelamin !== undefined) {
      fields.push("jenis_kelamin = ?");
      values.push(data.jenisKelamin);
    }
    if (data.type !== undefined) {
      fields.push("type = ?");
      values.push(data.type);
    }
    if (data.tindakPidana !== undefined) {
      fields.push("tindak_pidana = ?");
      values.push(data.tindakPidana);
    }
    if (data.program !== undefined) {
      fields.push("program = ?");
      values.push(data.program);
    }
    if (data.lamaPidana !== undefined) {
      fields.push("lama_pidana = ?");
      values.push(data.lamaPidana);
    }
    if (data.ekspirasiAkhir !== undefined) {
      fields.push("ekspirasi_akhir = ?");
      values.push(data.ekspirasiAkhir);
    }
    if (data.kelurahan !== undefined) {
      fields.push("kelurahan = ?");
      values.push(data.kelurahan);
    }
    if (data.kecamatan !== undefined) {
      fields.push("kecamatan = ?");
      values.push(data.kecamatan);
    }
    if (data.kabupaten !== undefined) {
      fields.push("kabupaten = ?");
      values.push(data.kabupaten);
    }
    if (data.keterangan !== undefined) {
      fields.push("keterangan = ?");
      values.push(data.keterangan);
    }

    if (fields.length === 0) return;

    values.push(id);

    const sql = `UPDATE klien SET ${fields.join(", ")} WHERE id = ?`;
    await dbPromise.query(sql, values);
  },

  delete: async (id) => {
    await dbPromise.beginTransaction();

    try {
      const [klienDeleteResult] = await dbPromise.query(
        "DELETE FROM klien WHERE id = ?",
        [id],
      );

      let deletedAcceptedRegistrations = 0;

      if (klienDeleteResult.affectedRows > 0) {
        const [acceptedTableRows] = await dbPromise.query(
          `SHOW TABLES LIKE '${ACCEPTED_REGISTRATION_TABLE}'`,
        );

        if (acceptedTableRows.length > 0) {
          const [acceptedDeleteResult] = await dbPromise.query(
            `DELETE FROM ${ACCEPTED_REGISTRATION_TABLE} WHERE klien_id = ?`,
            [id],
          );
          deletedAcceptedRegistrations = acceptedDeleteResult.affectedRows || 0;
        }
      }

      await dbPromise.commit();

      return {
        deletedKlien: klienDeleteResult.affectedRows || 0,
        deletedAcceptedRegistrations,
      };
    } catch (error) {
      await dbPromise.rollback();
      throw error;
    }
  },
};

module.exports = Klien;
