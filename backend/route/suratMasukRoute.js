const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const SuratMasuk = require("../model/suratMasukModel");
const ActivityLog = require("../model/activityLogModel");

// Setup upload folder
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
    console.error("Gagal menyimpan activity log surat masuk:", err.message);
  }
};

// ==================== MULTER / FILE UPLOAD ====================

// GET all surat masuk
router.get("/", (req, res) => {
  SuratMasuk.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET surat masuk by id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  SuratMasuk.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length)
      return res.status(404).json({ error: "Data tidak ditemukan" });
    res.json(results[0]);
  });
});

// CREATE surat masuk (file upload)
router.post("/", upload.single("file"), (req, res) => {
  const { tanggal, nomorSurat, suratDari, perihal } = req.body;
  let fileName = null;
  let filePath = null;

  if (req.file) {
    fileName = req.file.originalname;
    filePath = req.file.path;
  }

  SuratMasuk.create(
    { tanggal, nomorSurat, suratDari, perihal, fileName, filePath },
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      writeLog({
        user: actorFromReq(req),
        action: "CREATE",
        module: "SURAT",
        description: `Membuat surat masuk: ${nomorSurat || `#${result.insertId}`}`,
      });
      res.json({
        message: "Surat masuk berhasil ditambahkan",
        id: result.insertId,
      });
    },
  );
});

// UPDATE surat masuk (file upload optional)
router.put("/:id", upload.single("file"), (req, res) => {
  const { id } = req.params;
  const { tanggal, nomorSurat, suratDari, perihal } = req.body;
  SuratMasuk.getById(id, (getErr, rows) => {
    if (getErr) return res.status(500).json({ error: getErr.message });
    if (!rows.length)
      return res.status(404).json({ error: "Data tidak ditemukan" });

    let fileName = rows[0].file_name ?? null;
    let filePath = rows[0].file_path ?? null;

    if (req.file) {
      if (filePath && fs.existsSync(filePath)) {
        fs.unlink(filePath, () => {});
      }
      fileName = req.file.originalname;
      filePath = req.file.path;
    }

    SuratMasuk.update(
      id,
      { tanggal, nomorSurat, suratDari, perihal, fileName, filePath },
      (err) => {
        if (err) return res.status(500).json({ error: err.message });
        writeLog({
          user: actorFromReq(req),
          action: "UPDATE",
          module: "SURAT",
          description: `Memperbarui surat masuk #${id}${nomorSurat ? ` (${nomorSurat})` : ""}`,
        });
        res.json({ message: "Surat masuk berhasil diperbarui" });
      },
    );
  });
});

// DELETE surat masuk
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  // Hapus file fisik jika ada
  SuratMasuk.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length && results[0].file_path) {
      fs.unlink(results[0].file_path, () => {});
    }

    SuratMasuk.delete(id, (err) => {
      if (err) return res.status(500).json({ error: err.message });
      writeLog({
        user: actorFromReq(req),
        action: "DELETE",
        module: "SURAT",
        description: `Menghapus surat masuk #${id}`,
      });
      res.json({ message: "Surat masuk berhasil dihapus" });
    });
  });
});

// ==================== RAW JSON (tanpa file) ====================

// CREATE surat masuk JSON
router.post("/json", (req, res) => {
  const { tanggal, nomorSurat, suratDari, perihal } = req.body;
  SuratMasuk.create(
    { tanggal, nomorSurat, suratDari, perihal, fileName: null, filePath: null },
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      writeLog({
        user: actorFromReq(req),
        action: "CREATE",
        module: "SURAT",
        description: `Membuat surat masuk: ${nomorSurat || `#${result.insertId}`}`,
      });
      res.json({
        message: "Surat masuk berhasil ditambahkan",
        id: result.insertId,
      });
    },
  );
});

// UPDATE surat masuk JSON
router.put("/json/:id", (req, res) => {
  const { id } = req.params;
  const { tanggal, nomorSurat, suratDari, perihal } = req.body;
  SuratMasuk.update(
    id,
    { tanggal, nomorSurat, suratDari, perihal, fileName: null, filePath: null },
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      writeLog({
        user: actorFromReq(req),
        action: "UPDATE",
        module: "SURAT",
        description: `Memperbarui surat masuk #${id}${nomorSurat ? ` (${nomorSurat})` : ""}`,
      });
      res.json({ message: "Surat masuk berhasil diperbarui" });
    },
  );
});

// DELETE surat masuk JSON (sama seperti di atas)
router.delete("/json/:id", (req, res) => {
  const { id } = req.params;
  SuratMasuk.delete(id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "SURAT",
      description: `Menghapus surat masuk #${id}`,
    });
    res.json({ message: "Surat masuk berhasil dihapus" });
  });
});

// DOWNLOAD PDF
router.get("/download/:id", (req, res) => {
  const { id } = req.params;

  SuratMasuk.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!results.length) return res.status(404).json({ error: "File tidak ditemukan" });

    const filePath = results[0].file_path;
    const fileName = results[0].file_name || "surat.pdf";

    if (!filePath) return res.status(404).json({ error: "File tidak ada di server" });

    // Kirim file ke client
    res.download(filePath, fileName, (err) => {
      if (err) console.error("Error download file:", err);
    });
  });
});

module.exports = router;
