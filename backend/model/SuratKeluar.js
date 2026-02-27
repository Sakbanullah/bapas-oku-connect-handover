// backend/model/SuratKeluar.js
const db = require("../db"); // pastikan db.js sudah export koneksi MySQL

class SuratKeluar {
  static async getAll() {
    try {
      const [rows] = await db
        .promise()
        .query("SELECT * FROM surat_keluar");

      const sortedRows = [...rows].sort((a, b) => {
        const aNomor =
          a.nomor_urut ??
          a.nomorUrut ??
          String(a.nomor_surat ?? a.nomorSurat ?? "").split("-").pop() ??
          "0";
        const bNomor =
          b.nomor_urut ??
          b.nomorUrut ??
          String(b.nomor_surat ?? b.nomorSurat ?? "").split("-").pop() ??
          "0";

        return (parseInt(String(aNomor), 10) || 0) - (parseInt(String(bNomor), 10) || 0);
      });
      // map DB columns to frontend fields, supporting snake_case and camelCase
      return sortedRows.map((r) => ({
        id: r.id,
        tanggal: r.tanggal,
        nomorSurat: r.nomor_surat ?? r.nomorSurat,
        bukuId: r.buku_id ?? r.bukuId,
        kodeTipe: r.kode_tipe ?? r.kodeTipe,
        nomorUrut: r.nomor_urut ?? r.nomorUrut,
        alamatTujuan: r.alamat_tujuan ?? r.alamatTujuan,
        perihal: r.perihal,
        fileName: r.file_name ?? r.fileName,
        fileUrl: r.file_url ?? r.fileUrl,
        createdAt: r.created_at ?? r.createdAt,
        createdBy: r.created_by ?? r.createdBy,
      }));
    } catch (error) {
      console.error("GET surat_keluar error:", error);
      throw error;
    }
  }

  static async getById(id) {
    try {
      const [rows] = await db
        .promise()
        .query("SELECT * FROM surat_keluar WHERE id = ? LIMIT 1", [id]);
      if (!rows.length) return null;
      const r = rows[0];
      return {
        id: r.id,
        tanggal: r.tanggal,
        nomorSurat: r.nomor_surat ?? r.nomorSurat,
        bukuId: r.buku_id ?? r.bukuId,
        kodeTipe: r.kode_tipe ?? r.kodeTipe,
        nomorUrut: r.nomor_urut ?? r.nomorUrut,
        alamatTujuan: r.alamat_tujuan ?? r.alamatTujuan,
        perihal: r.perihal,
        fileName: r.file_name ?? r.fileName,
        filePath: r.file_path ?? r.filePath,
        fileUrl: r.file_url ?? r.fileUrl,
        createdAt: r.created_at ?? r.createdAt,
        createdBy: r.created_by ?? r.createdBy,
      };
    } catch (error) {
      console.error("GET surat_keluar by ID error:", error);
      throw error;
    }
  }

  static async create(data) {
    const {
      tanggal,
      nomorSurat,
      bukuId,
      kodeTipe,
      nomorUrut,
      alamatTujuan,
      perihal,
      fileName,
      filePath,
      fileUrl,
      createdBy,
    } = data;

    // support snake_case input names as well
    let nomorSuratVal = nomorSurat ?? data.nomor_surat;
    const bukuIdVal = bukuId ?? data.buku_id;
    const kodeTipeVal = kodeTipe ?? data.kode_tipe;
    const nomorUrutVal = nomorUrut ?? data.nomor_urut;
    const alamatTujuanVal = alamatTujuan ?? data.alamat_tujuan;
    const fileNameVal = fileName ?? data.file_name;
    const filePathVal = filePath ?? data.file_path;
    const fileUrlVal = fileUrl ?? data.file_url;
    let createdByVal = createdBy ?? data.created_by;
    if (createdByVal == null) createdByVal = 'system';

    try {
      // if nomorSurat not provided, try to generate from bukusurat.kode, kodeTipe, nomorUrut
      if (!nomorSuratVal && bukuIdVal && nomorUrutVal && kodeTipeVal) {
        try {
          const [rows] = await db.promise().query(
            "SELECT kode FROM bukusurat WHERE id = ? LIMIT 1",
            [bukuIdVal],
          );
          const bukuKode = rows && rows[0] ? rows[0].kode : null;
          if (bukuKode) {
            nomorSuratVal = `WP.6.PAS.26-${bukuKode}.${kodeTipeVal}-${nomorUrutVal}`;
          } else {
            // fallback: use bukuId if kode not found so nomorSurat is not null
            nomorSuratVal = `WP.6.PAS.26-${bukuIdVal}.${kodeTipeVal}-${nomorUrutVal}`;
          }
        } catch (e) {
          // ignore and continue; database may not have bukusurat table or query failed
        }
      }

      try {
        const [result] = await db.promise().query(
          `INSERT INTO surat_keluar 
            (tanggal, nomor_surat, buku_id, kode_tipe, nomor_urut, alamat_tujuan, perihal, file_name, file_path, file_url, created_by, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
          [
            tanggal,
            nomorSuratVal,
            bukuIdVal,
            kodeTipeVal,
            nomorUrutVal,
            alamatTujuanVal,
            perihal,
            fileNameVal,
            filePathVal,
            fileUrlVal,
            createdByVal,
          ],
        );
        return result;
      } catch (err) {
        // Try without file_path if it doesn't exist in the table
        if (err && err.code === "ER_BAD_FIELD_ERROR") {
          try {
            const [result2] = await db.promise().query(
              `INSERT INTO surat_keluar 
                (tanggal, nomor_surat, buku_id, kode_tipe, nomor_urut, alamat_tujuan, perihal, file_name, file_url, created_by, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
              [
                tanggal,
                nomorSuratVal,
                bukuIdVal,
                kodeTipeVal,
                nomorUrutVal,
                alamatTujuanVal,
                perihal,
                fileNameVal,
                fileUrlVal,
                createdByVal,
              ],
            );
            return result2;
          } catch (err2) {
            // Try camelCase version
            const [result3] = await db.promise().query(
              `INSERT INTO surat_keluar 
                (tanggal, nomorSurat, bukuId, kodeTipe, nomorUrut, alamatTujuan, perihal, fileName, fileUrl, createdBy, createdAt)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
              [
                tanggal,
                nomorSuratVal,
                bukuIdVal,
                kodeTipeVal,
                nomorUrutVal,
                alamatTujuanVal,
                perihal,
                fileNameVal,
                fileUrlVal,
                createdByVal,
              ],
            );
            return result3;
          }
        }
        throw err;
      }
    } catch (error) {
      console.error("CREATE surat_keluar error:", error);
      throw error;
    }
  }

  static async update(id, data) {
    const {
      tanggal,
      nomorSurat,
      bukuId,
      kodeTipe,
      nomorUrut,
      alamatTujuan,
      perihal,
      fileName,
      filePath,
      fileUrl,
    } = data;

    try {
      try {
        const [result] = await db.promise().query(
          `UPDATE surat_keluar SET
            tanggal=?, nomor_surat=?, buku_id=?, kode_tipe=?, nomor_urut=?, alamat_tujuan=?, perihal=?, file_name=?, file_path=?, file_url=?
            WHERE id=?`,
          [
            tanggal,
            nomorSurat,
            bukuId,
            kodeTipe,
            nomorUrut,
            alamatTujuan,
            perihal,
            fileName,
            filePath,
            fileUrl,
            id,
          ],
        );
        return result;
      } catch (err) {
        // Try without file_path if it doesn't exist
        if (err && err.code === "ER_BAD_FIELD_ERROR") {
          try {
            const [result2] = await db.promise().query(
              `UPDATE surat_keluar SET
                tanggal=?, nomor_surat=?, buku_id=?, kode_tipe=?, nomor_urut=?, alamat_tujuan=?, perihal=?, file_name=?, file_url=?
                WHERE id=?`,
              [
                tanggal,
                nomorSurat,
                bukuId,
                kodeTipe,
                nomorUrut,
                alamatTujuan,
                perihal,
                fileName,
                fileUrl,
                id,
              ],
            );
            return result2;
          } catch (err2) {
            // Try camelCase version
            const [result3] = await db.promise().query(
              `UPDATE surat_keluar SET
                tanggal=?, nomorSurat=?, bukuId=?, kodeTipe=?, nomorUrut=?, alamatTujuan=?, perihal=?, fileName=?, fileUrl=?
                WHERE id=?`,
              [
                tanggal,
                nomorSurat,
                bukuId,
                kodeTipe,
                nomorUrut,
                alamatTujuan,
                perihal,
                fileName,
                fileUrl,
                id,
              ],
            );
            return result3;
          }
        }
        throw err;
      }
    } catch (error) {
      console.error("UPDATE surat_keluar error:", error);
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await db
        .promise()
        .query("DELETE FROM surat_keluar WHERE id=?", [id]);
      return result;
    } catch (error) {
      console.error("DELETE surat_keluar error:", error);
      throw error;
    }
  }
}

module.exports = SuratKeluar;
