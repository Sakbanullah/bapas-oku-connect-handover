const express = require("express");
const multer = require("multer");
const db = require("../db");
const authMiddleware = require("../middleware/authMiddleware");
const ActivityLog = require("../model/activityLogModel");
const Klien = require("../model/klienModel");
const RegistrasiKlien = require("../model/registrasiKlienModel");

const router = express.Router();
const dbPromise = db.promise();
const actorFromReq = (req) => req.user?.name || req.user?.username || "System";

const writeLog = async (data) => {
  try {
    await ActivityLog.create(data);
  } catch (err) {
    console.error("Gagal menyimpan activity log registrasi:", err.message);
  }
};

const KATEGORI_TO_TYPE = {
  DEWASA: "BKD",
  ANAK: "BKA",
};

const JENIS_KELAMIN_TO_KLIEN = {
  "LAKI-LAKI": "L",
  PEREMPUAN: "P",
  LAINNYA: "LAINNYA",
};

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 5 * 1024 * 1024 },
});

const fileFields = [
  { name: "foto_tampak_depan", maxCount: 1 },
  { name: "foto_tampak_kanan", maxCount: 1 },
  { name: "foto_tampak_kiri", maxCount: 1 },
  { name: "foto_ciri_khusus", maxCount: 1 },
  { name: "foto_cacat_tubuh", maxCount: 1 },
];

const extractFilePath = (files, fieldName) =>
  files?.[fieldName]?.[0]?.path || null;

const toNullable = (value) => {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  return value;
};

// Validasi field-field wajib diisi untuk registrasi klien
const REQUIRED_FIELDS = [
  "status_perkawinan",
  "kewarganegaraan",
  "pekerjaan_terakhir",
  "tinggi_badan",
  "berat_badan",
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
];

const validateRequiredFields = (body) => {
  const missingFields = [];
  
  for (const field of REQUIRED_FIELDS) {
    const value = String(body[field] || "").trim();
    if (!value) {
      missingFields.push(field);
    }
  }
  
  return missingFields;
};

/* =========================
   CREATE REGISTRASI (PUBLIC)
========================= */
router.post("/", upload.fields(fileFields), async (req, res) => {
  try {
    await RegistrasiKlien.ensureSchema();

    // Validasi field-field wajib diisi
    const missingFields = validateRequiredFields(req.body);
    if (missingFields.length > 0) {
      return res.status(400).json({
        message: "Field wajib diisi tidak lengkap",
        missingFields: missingFields,
      });
    }

    const alamatLengkap = toNullable(req.body.alamat_lengkap)
      || [req.body.kelurahan, req.body.kecamatan, req.body.kabupaten]
        .map((part) => String(part || "").trim())
        .filter(Boolean)
        .join(", ")
      || null;

    const payload = {
      ...req.body,
      alamat_lengkap: alamatLengkap,
      foto_tampak_depan: extractFilePath(req.files, "foto_tampak_depan"),
      foto_tampak_kanan: extractFilePath(req.files, "foto_tampak_kanan"),
      foto_tampak_kiri: extractFilePath(req.files, "foto_tampak_kiri"),
      foto_ciri_khusus: extractFilePath(req.files, "foto_ciri_khusus"),
      foto_cacat_tubuh: extractFilePath(req.files, "foto_cacat_tubuh"),
    };

    delete payload.kelurahan;
    delete payload.kecamatan;
    delete payload.kabupaten;

    const [result] = await dbPromise.query(
      `INSERT INTO registrasi_klien_online SET ?`,
      payload
    );

    res.status(201).json({
      message: "Registrasi berhasil dikirim",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Gagal membuat registrasi:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   GET ALL (TANPA AUTH)
========================= */
router.get("/", async (req, res) => {
  try {
    await RegistrasiKlien.ensureSchema();

    const [rows] = await dbPromise.query(
      `SELECT * FROM registrasi_klien_online ORDER BY id DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error("Gagal ambil data:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   GET BY ID
========================= */
router.get("/:id", async (req, res) => {
  try {
    await RegistrasiKlien.ensureSchema();

    const [rows] = await dbPromise.query(
      `SELECT * FROM registrasi_klien_online WHERE id = ?`,
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error("Gagal ambil detail:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   TERIMA (TRANSACTION BENAR)
========================= */
router.post("/terima", authMiddleware, async (req, res) => {
  try {
    await Klien.ensureSchema();
    await RegistrasiKlien.ensureSchema();
    await dbPromise.beginTransaction();

    const { id } = req.body;

    if (!id) {
      await dbPromise.rollback();
      return res.status(400).json({ message: "ID wajib ada" });
    }

    // Ambil data dari registrasi
    const [rows] = await dbPromise.query(
      `SELECT * FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      await dbPromise.rollback();
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    const data = rows[0];
    const mappedType = KATEGORI_TO_TYPE[data.kategori_klien];

    // Validasi
    if (!data.nama_lengkap || !mappedType) {
      await dbPromise.rollback();
      return res.status(400).json({
        message: "Data registrasi tidak valid untuk dipindahkan ke tabel klien",
      });
    }

    const acceptedBy = req.user?.name || req.user?.username || "System";
    const klienPayload = {
      source_registrasi_id: data.id,
      accepted_by: acceptedBy,
      accepted_at: new Date(),
      email: toNullable(data.email),
      tanggal_diterima: toNullable(data.tanggal_diterima),
      nama: data.nama_lengkap,
      residivis: toNullable(data.residivis) || "TIDAK",
      tempat_lahir: toNullable(data.tempat_lahir),
      tanggal_lahir: toNullable(data.tanggal_lahir),
      pendidikan: toNullable(data.pendidikan),
      pekerjaan_semula: toNullable(data.pekerjaan_semula),
      status_perkawinan: toNullable(data.status_perkawinan),
      kewarganegaraan: toNullable(data.kewarganegaraan),
      pekerjaan_terakhir: toNullable(data.pekerjaan_terakhir),
      tinggi_badan: toNullable(data.tinggi_badan),
      berat_badan: toNullable(data.berat_badan),
      type: mappedType,
      jenis_kelamin: JENIS_KELAMIN_TO_KLIEN[data.jenis_kelamin] || null,
      agama: toNullable(data.agama),
      alamat_lengkap:
        toNullable(data.alamat_lengkap)
        || [data.kelurahan, data.kecamatan, data.kabupaten]
          .map((part) => String(part || "").trim())
          .filter(Boolean)
          .join(", ")
        || null,
      nomor_hp_klien: toNullable(data.nomor_hp_klien),
      nama_ayah: toNullable(data.nama_ayah),
      tanggal_lahir_ayah: toNullable(data.tanggal_lahir_ayah),
      pekerjaan_ayah: toNullable(data.pekerjaan_ayah),
      tempat_tinggal_ayah: toNullable(data.tempat_tinggal_ayah),
      nama_ibu: toNullable(data.nama_ibu),
      tanggal_lahir_ibu: toNullable(data.tanggal_lahir_ibu),
      pekerjaan_ibu: toNullable(data.pekerjaan_ibu),
      tempat_tinggal_ibu: toNullable(data.tempat_tinggal_ibu),
      nama_pasangan: toNullable(data.nama_pasangan),
      tanggal_lahir_pasangan: toNullable(data.tanggal_lahir_pasangan),
      asal_pasangan: toNullable(data.asal_pasangan),
      nama_anak: toNullable(data.nama_anak),
      nomor_hp_penjamin: toNullable(data.nomor_hp_penjamin),
      nomor_register: toNullable(data.nomor_register),
      nomor_sk: toNullable(data.nomor_sk),
      tanggal_sk: toNullable(data.tanggal_sk),
      upt_asal: toNullable(data.upt_asal),
      masa_pembimbingan: toNullable(data.masa_pembimbingan),
      tanggal_pembimbingan_awal: toNullable(data.tanggal_pembimbingan_awal),
      tanggal_pembimbingan_lanjutan: toNullable(data.tanggal_pembimbingan_lanjutan),
      tanggal_pembimbingan_akhir: toNullable(data.tanggal_pembimbingan_akhir),
      perkara: toNullable(data.perkara),
      tindak_pidana: toNullable(data.perkara),
      masa_pidana: toNullable(data.masa_pidana),
      lama_pidana: toNullable(data.masa_pidana),
      tanggal_ditahan: toNullable(data.tanggal_ditahan),
      dua_per_tiga_mp: toNullable(data.dua_per_tiga_mp),
      ekspirasi: toNullable(data.ekspirasi),
      ekspirasi_akhir: toNullable(data.ekspirasi),
      jenis_laporan: toNullable(data.jenis_laporan),
      program: toNullable(data.jenis_laporan),
      nama_pk: toNullable(data.nama_pk),
      foto_tampak_depan: toNullable(data.foto_tampak_depan),
      foto_tampak_kanan: toNullable(data.foto_tampak_kanan),
      foto_tampak_kiri: toNullable(data.foto_tampak_kiri),
      foto_ciri_khusus: toNullable(data.foto_ciri_khusus),
      foto_cacat_tubuh: toNullable(data.foto_cacat_tubuh),
      keterangan_lain: toNullable(data.keterangan_lain),
      keterangan: toNullable(data.keterangan_lain),
    };
    const columns = Object.keys(klienPayload);
    const [klienInsertResult] = await dbPromise.query(
      `INSERT INTO klien (${columns.join(", ")}, created_at) VALUES (${columns
        .map(() => "?")
        .join(", ")}, NOW())`,
      [...columns.map((column) => klienPayload[column])]
    );
    const klienId = klienInsertResult.insertId || null;

    // Hapus dari registrasi
    await dbPromise.query(
      `DELETE FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    await dbPromise.commit();

    await writeLog({
      user: actorFromReq(req),
      action: "ACCEPT",
      module: "REGISTRASI",
      description: `Menerima registrasi klien: ${data.nama_lengkap || `#${id}`}`,
    });

    res.json({
      message: "Registrasi diterima dan dipindahkan penuh ke klien",
      klienId,
    });
  } catch (error) {
    try {
      await dbPromise.rollback();
    } catch (rollbackError) {
      console.error("Rollback TERIMA gagal:", rollbackError);
    }
    console.error("Error TERIMA:", error);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   TOLAK
========================= */
router.delete("/tolak/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await dbPromise.query(
      `SELECT id, nama_lengkap FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Data tidak ditemukan" });
    }

    await dbPromise.query(
      `DELETE FROM registrasi_klien_online WHERE id = ?`,
      [id]
    );

    await writeLog({
      user: actorFromReq(req),
      action: "REJECT",
      module: "REGISTRASI",
      description: `Menolak registrasi klien: ${rows[0]?.nama_lengkap || `#${id}`}`,
    });

    res.json({ message: "Registrasi ditolak dan dihapus" });
  } catch (error) {
    console.error("Error TOLAK:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
