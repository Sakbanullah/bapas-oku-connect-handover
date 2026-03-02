// backend/route/suratKeluarRoute.js
const express = require("express");
const router = express.Router();
const SuratKeluar = require("../model/SuratKeluar");
const ActivityLog = require("../model/activityLogModel");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const upload = multer({ dest: "uploads/" });

const actorFromReq = (req) =>
  req.body?.userName ||
  req.body?.user ||
  req.body?.actor ||
  req.body?.createdBy ||
  req.body?.updatedBy ||
  req.query?.user ||
  "System";

const writeLog = async (data) => {
  try {
    await ActivityLog.create(data);
  } catch (err) {
    console.error("Gagal menyimpan activity log surat keluar:", err.message);
  }
};

const extractCodeFromNomorSurat = (nomorSurat) => {
  const value = String(nomorSurat || "");
  const match = value.match(/^WP\.6\.PAS\.26-([^.]+)\./);
  return match ? match[1] : null;
};

const renameUploadedPdf = async ({ reqFile, kodeBuku, nomorUrut }) => {
  if (!reqFile) return { fileName: null, filePath: null };
  const safeKode = String(kodeBuku || "SURAT").replace(/[^A-Za-z0-9_-]/g, "");
  const safeNomor = String(nomorUrut || "0000").replace(/[^0-9]/g, "").padStart(4, "0");
  const targetName = `${safeKode}-${safeNomor}.pdf`;
  const targetPath = path.join("uploads", targetName);

  if (fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
  }
  fs.renameSync(reqFile.path, targetPath);
  return { fileName: targetName, filePath: targetPath };
};

// GET all
router.get("/", async (req, res) => {
  try {
    const data = await SuratKeluar.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET next available nomor urut by buku
router.get("/next-number", async (req, res) => {
  try {
    const bukuId = req.query.bukuId || req.query.buku_id;
    if (!bukuId) {
      return res.status(400).json({ error: "bukuId wajib diisi" });
    }

    const nomorUrut = await SuratKeluar.getNextNomorUrutByBukuId(bukuId);
    const kodeBuku = await SuratKeluar.getBukuKodeById(bukuId);
    res.json({ bukuId, kodeBuku, nomorUrut });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const body = { ...req.body };
    const bukuId = body.bukuId || body.buku_id;
    if (!bukuId) {
      return res.status(400).json({ error: "bukuId wajib diisi" });
    }

    const kodeTipe = body.kodeTipe || body.kode_tipe;
    if (!kodeTipe) {
      return res.status(400).json({ error: "kodeTipe wajib diisi" });
    }

    const requestedNomorUrut = body.nomorUrut || body.nomor_urut;
    const nomorUrut = requestedNomorUrut
      ? SuratKeluar.normalizeNomorUrut(requestedNomorUrut)
      : await SuratKeluar.getNextNomorUrutByBukuId(bukuId);
    body.nomorUrut = nomorUrut;
    body.nomor_urut = nomorUrut;

    if (!body.nomorSurat && !body.nomor_surat) {
      const generatedNomorSurat = await SuratKeluar.buildNomorSurat({
        bukuId,
        kodeTipe,
        nomorUrut,
      });
      body.nomorSurat = generatedNomorSurat;
      body.nomor_surat = generatedNomorSurat;
    }

    if (req.file) {
      const kodeBuku =
        (await SuratKeluar.getBukuKodeById(bukuId)) ||
        extractCodeFromNomorSurat(body.nomorSurat || body.nomor_surat) ||
        "SURAT";
      const renamed = await renameUploadedPdf({
        reqFile: req.file,
        kodeBuku,
        nomorUrut,
      });
      body.fileName = renamed.fileName;
      body.filePath = renamed.filePath;
    }

    const result = await SuratKeluar.create(body);
    await writeLog({
      user: actorFromReq(req),
      action: "CREATE",
      module: "SURAT",
      description: `Membuat surat keluar: ${body.nomorSurat || body.nomor_surat || "(tanpa nomor)"}`,
    });
    res.json({ message: "Surat keluar dibuat", result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// PUT update
router.put("/:id", upload.single("file"), async (req, res) => {
  try {
    const body = { ...req.body };
    const existing = await SuratKeluar.getById(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: "Data tidak ditemukan" });
    }

    const bukuId = body.bukuId || body.buku_id || existing.bukuId;
    const nomorUrut =
      SuratKeluar.normalizeNomorUrut(
        body.nomorUrut || body.nomor_urut || existing.nomorUrut || "0001",
      );
    body.nomorUrut = nomorUrut;
    body.nomor_urut = nomorUrut;

    if (!body.nomorSurat && !body.nomor_surat) {
      const kodeTipe = body.kodeTipe || body.kode_tipe || existing.kodeTipe;
      const nomorSurat = await SuratKeluar.buildNomorSurat({
        bukuId,
        kodeTipe,
        nomorUrut,
      });
      body.nomorSurat = nomorSurat;
      body.nomor_surat = nomorSurat;
    }

    if (req.file) {
      if (existing.filePath && fs.existsSync(existing.filePath)) {
        fs.unlinkSync(existing.filePath);
      }
      const kodeBuku =
        (await SuratKeluar.getBukuKodeById(bukuId)) ||
        extractCodeFromNomorSurat(body.nomorSurat || body.nomor_surat) ||
        "SURAT";
      const renamed = await renameUploadedPdf({
        reqFile: req.file,
        kodeBuku,
        nomorUrut,
      });
      body.fileName = renamed.fileName;
      body.filePath = renamed.filePath;
    } else {
      body.fileName = existing.fileName ?? null;
      body.filePath = existing.filePath ?? null;
    }
    const result = await SuratKeluar.update(req.params.id, body);
    await writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "SURAT",
      description: `Memperbarui surat keluar #${req.params.id}${body.nomorSurat ? ` (${body.nomorSurat})` : ""}`,
    });
    res.json({ message: "Surat keluar diperbarui", result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const existing = await SuratKeluar.getById(req.params.id);
    if (existing?.filePath && fs.existsSync(existing.filePath)) {
      fs.unlinkSync(existing.filePath);
    }
    const result = await SuratKeluar.delete(req.params.id);
    await writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "SURAT",
      description: `Menghapus surat keluar: ${existing?.nomorSurat || `#${req.params.id}`}`,
    });
    res.json({ message: "Surat keluar dihapus", result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DOWNLOAD PDF
router.get("/download/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const data = await SuratKeluar.getById(id);

    if (!data) {
      return res.status(404).json({ error: "File tidak ditemukan" });
    }

    const filePath = data.file_path || data.filePath;
    const fileName = data.file_name || data.fileName || "surat.pdf";

    if (!filePath || !fs.existsSync(filePath)) {
      return res.status(404).json({ error: "File tidak ada di server" });
    }

    // Kirim file ke client
    res.download(filePath, fileName, (err) => {
      if (err) console.error("Error download file:", err);
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
