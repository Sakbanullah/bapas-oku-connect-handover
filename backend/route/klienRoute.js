const express = require("express");
const router = express.Router();
const Klien = require("../model/klienModel");
const ActivityLog = require("../model/activityLogModel");
const { generateKlienRegistrationPdf } = require("../utils/klienRegistrationPdf");

const multer = require("multer");
const fs = require("fs");
const upload = multer({ dest: "uploads/" });

const cpUpload = upload.fields([
  { name: "fotoTampakDepan", maxCount: 1 },
  { name: "fotoTampakKanan", maxCount: 1 },
  { name: "fotoTampakKiri", maxCount: 1 },
  { name: "fotoCiriKhusus", maxCount: 1 },
  { name: "fotoCacatTubuh", maxCount: 1 },
]);

const actorFromReq = (req) =>
  req.body?.userName ||
  req.body?.user ||
  req.body?.actor ||
  req.body?.createdBy ||
  req.body?.updatedBy ||
  "System";

const writeLog = async (data) => {
  try {
    await ActivityLog.create(data);
  } catch (err) {
    console.error("Gagal menyimpan activity log klien:", err.message);
  }
};

// GET all
router.get("/", async (req, res) => {
  try {
    const data = await Klien.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET by id
router.get("/:id", async (req, res) => {
  try {
    const data = await Klien.getById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Klien tidak ditemukan" });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id/berkas-pendaftaran", async (req, res) => {
  try {
    const klien = await Klien.getById(req.params.id);

    if (!klien) {
      return res.status(404).json({ message: "Klien tidak ditemukan" });
    }

    const { bytes, fileName } = await generateKlienRegistrationPdf(klien);

    const mode = String(req.query.mode || "download").toLowerCase();
    const dispositionType = mode === "inline" ? "inline" : "attachment";

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `${dispositionType}; filename="${encodeURIComponent(fileName)}"`,
    );
    return res.send(Buffer.from(bytes));
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

router.get("/:id/berkas-pendaftaran/preview", async (req, res) => {
  try {
    const klien = await Klien.getById(req.params.id);

    if (!klien) {
      return res.status(404).send("Klien tidak ditemukan");
    }

    const { bytes, fileName } = await generateKlienRegistrationPdf(klien);
    const pdfBase64 = Buffer.from(bytes).toString("base64");
    const safeTitle = String(fileName).replace(/[<>]/g, "");

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.send(`<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeTitle}</title>
    <style>
      html, body {
        margin: 0;
        height: 100%;
        background: #0f172a;
      }
      iframe {
        border: 0;
        width: 100%;
        height: 100%;
        display: block;
        background: white;
      }
    </style>
  </head>
  <body>
    <iframe
      title="${safeTitle}"
      src="data:application/pdf;base64,${pdfBase64}"
    ></iframe>
  </body>
</html>`);
  } catch (error) {
    return res.status(500).send(error.message);
  }
});

// POST
router.post("/", cpUpload, async (req, res) => {
  try {
    const body = { ...req.body };
    if (req.files) {
      if (req.files.fotoTampakDepan) body.fotoTampakDepan = req.files.fotoTampakDepan[0].path;
      if (req.files.fotoTampakKanan) body.fotoTampakKanan = req.files.fotoTampakKanan[0].path;
      if (req.files.fotoTampakKiri) body.fotoTampakKiri = req.files.fotoTampakKiri[0].path;
      if (req.files.fotoCiriKhusus) body.fotoCiriKhusus = req.files.fotoCiriKhusus[0].path;
      if (req.files.fotoCacatTubuh) body.fotoCacatTubuh = req.files.fotoCacatTubuh[0].path;
    }

    const insertId = await Klien.create(body);
    await writeLog({
      user: actorFromReq(req),
      action: "CREATE",
      module: "KLIEN",
      description: `Menambah klien: ${body.nama || `#${insertId}`}`,
    });
    res.status(201).json({
      message: "Klien berhasil ditambahkan",
      id: insertId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT
router.put("/:id", cpUpload, async (req, res) => {
  try {
    const body = { ...req.body };
    console.log("[KlienRoute] PUT /api/klien/:id headers:", req.headers);
    console.log("[KlienRoute] PUT /api/klien/:id params:", req.params);
    console.log("[KlienRoute] PUT /api/klien/:id body keys:", Object.keys(body));
    if (req.files) {
      if (req.files.fotoTampakDepan) body.fotoTampakDepan = req.files.fotoTampakDepan[0].path;
      if (req.files.fotoTampakKanan) body.fotoTampakKanan = req.files.fotoTampakKanan[0].path;
      if (req.files.fotoTampakKiri) body.fotoTampakKiri = req.files.fotoTampakKiri[0].path;
      if (req.files.fotoCiriKhusus) body.fotoCiriKhusus = req.files.fotoCiriKhusus[0].path;
      if (req.files.fotoCacatTubuh) body.fotoCacatTubuh = req.files.fotoCacatTubuh[0].path;
    }

    try {
      await Klien.update(req.params.id, body);
    } catch (err) {
      console.error("[KlienRoute] Error during Klien.update:", err && err.stack ? err.stack : err);
      throw err;
    }
    await writeLog({
      user: actorFromReq(req),
      action: "UPDATE",
      module: "KLIEN",
      description: `Memperbarui klien #${req.params.id}${body.nama ? ` (${body.nama})` : ""}`,
    });
    res.json({ message: "Klien berhasil diperbarui" });
  } catch (error) {
    console.error("[KlienRoute] PUT handler error:", error && error.stack ? error.stack : error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const existing = await Klien.getById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Klien tidak ditemukan" });
    }

    const deleteResult = await Klien.delete(req.params.id);
    await writeLog({
      user: actorFromReq(req),
      action: "DELETE",
      module: "KLIEN",
      description: `Menghapus klien: ${existing.nama || `#${req.params.id}`}`,
    });
    res.json({
      message: "Klien berhasil dihapus",
      deletedKlien: deleteResult.deletedKlien,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
