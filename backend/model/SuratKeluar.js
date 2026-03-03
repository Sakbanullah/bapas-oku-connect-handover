// backend/model/SuratKeluar.js
const db = require("../db"); // pastikan db.js sudah export koneksi MySQL

class SuratKeluar {
  static normalizeNomorUrut(value) {
    const numeric = parseInt(String(value ?? "0"), 10);
    return String(Number.isFinite(numeric) ? numeric : 0).padStart(4, "0");
  }

  static async getBukuKodeById(bukuId) {
    if (!bukuId) return null;
    const [rows] = await db
      .promise()
      .query("SELECT kode FROM bukusurat WHERE id = ? LIMIT 1", [bukuId]);
    return rows && rows[0] ? rows[0].kode : null;
  }

  static async getNextNomorUrutByBukuId(bukuId) {
    if (!bukuId) return "0001";

    let rows = [];
    try {
      [rows] = await db
        .promise()
        .query("SELECT nomor_urut FROM surat_keluar WHERE buku_id = ?", [bukuId]);
    } catch (err) {
      if (err && err.code !== "ER_BAD_FIELD_ERROR") throw err;
      [rows] = await db
        .promise()
        .query("SELECT nomorUrut FROM surat_keluar WHERE bukuId = ?", [bukuId]);
    }

    const usedNumbers = new Set(
      rows
        .map((r) => parseInt(String(r.nomor_urut ?? r.nomorUrut ?? "0"), 10))
        .filter((n) => Number.isFinite(n) && n > 0),
    );

    let candidate = 1;
    while (usedNumbers.has(candidate)) candidate += 1;
    return String(candidate).padStart(4, "0");
  }

  static async buildNomorSurat({ bukuId, kodeTipe, nomorUrut }) {
    if (!bukuId || !kodeTipe || !nomorUrut) return null;
    const bukuKode = await SuratKeluar.getBukuKodeById(bukuId);
    if (bukuKode) return `WP.6.PAS.26-${bukuKode}.${kodeTipe}-${nomorUrut}`;
    return `WP.6.PAS.26-${bukuId}.${kodeTipe}-${nomorUrut}`;
  }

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
    let nomorUrutVal = nomorUrut ?? data.nomor_urut;
    const alamatTujuanVal = alamatTujuan ?? data.alamat_tujuan;
    const fileNameVal = fileName ?? data.file_name;
    const filePathVal = filePath ?? data.file_path;
    const fileUrlVal = fileUrl ?? data.file_url;
    let createdByVal = createdBy ?? data.created_by;
    if (createdByVal == null) createdByVal = 'system';

    try {
      if (!nomorUrutVal && bukuIdVal) {
        nomorUrutVal = await SuratKeluar.getNextNomorUrutByBukuId(bukuIdVal);
      } else if (nomorUrutVal) {
        nomorUrutVal = SuratKeluar.normalizeNomorUrut(nomorUrutVal);
      }

      // if nomorSurat not provided, try to generate from bukusurat.kode, kodeTipe, nomorUrut
      if (!nomorSuratVal && bukuIdVal && nomorUrutVal && kodeTipeVal) {
        nomorSuratVal = await SuratKeluar.buildNomorSurat({
          bukuId: bukuIdVal,
          kodeTipe: kodeTipeVal,
          nomorUrut: nomorUrutVal,
        });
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
