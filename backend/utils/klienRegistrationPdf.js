const fs = require("fs");
const path = require("path");
const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");

const TEMPLATE_PATH = path.join(
  __dirname,
  "..",
  "format penerimaan klien (1).pdf",
);

const PLACEHOLDERS = [
  { key: "nama", x: 229, y: 364.5, width: 132, height: 15, size: 11 },
  { key: "jenisKelamin", x: 229, y: 344, width: 95, height: 15, size: 11 },
  { key: "nomorRegister", x: 229, y: 324.5, width: 95, height: 14, size: 10 },
  { key: "alamat", x: 229, y: 283.5, width: 210, height: 28, size: 10 },
  { key: "nomorHpKlien", x: 229, y: 261.5, width: 112, height: 15, size: 11 },
  { key: "namaPk", x: 229, y: 240.5, width: 92, height: 15, size: 11 },
];

const FALLBACK_VALUE = "-";

const normalizeText = (value) => {
  if (value === undefined || value === null) return FALLBACK_VALUE;

  const cleaned = String(value).replace(/\s+/g, " ").trim();
  return cleaned || FALLBACK_VALUE;
};

const formatJenisKelamin = (value) => {
  const normalized = String(value || "").trim().toUpperCase();

  if (normalized === "L") return "Laki-laki";
  if (normalized === "P") return "Perempuan";
  if (normalized === "LAKI-LAKI") return "Laki-laki";
  if (normalized === "PEREMPUAN") return "Perempuan";

  return normalizeText(value);
};

const buildAlamat = (klien) => {
  const parts = [klien.kelurahan, klien.kecamatan, klien.kabupaten]
    .map((part) => normalizeText(part))
    .filter((part) => part !== FALLBACK_VALUE);

  return parts.length > 0 ? parts.join(", ") : FALLBACK_VALUE;
};

const sanitizeFileName = (value) =>
  String(value || "berkas-pendaftaran")
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const fitText = ({ text, font, fontSize, maxWidth }) => {
  let currentSize = fontSize;
  while (currentSize > 8 && font.widthOfTextAtSize(text, currentSize) > maxWidth) {
    currentSize -= 0.5;
  }

  return currentSize;
};

const wrapText = ({ text, font, fontSize, maxWidth }) => {
  const words = String(text).split(" ");
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
    }
    current = word;
  }

  if (current) {
    lines.push(current);
  }

  return lines.length > 0 ? lines : [FALLBACK_VALUE];
};

const buildPdfFieldValues = (klien) => ({
  nama: normalizeText(klien.nama),
  jenisKelamin: formatJenisKelamin(klien.jenis_kelamin),
  nomorRegister: normalizeText(klien.nomor_register),
  alamat: buildAlamat(klien),
  nomorHpKlien: normalizeText(klien.nomor_hp_klien),
  namaPk: normalizeText(klien.nama_pk),
});

const generateKlienRegistrationPdf = async (klien) => {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error("Template PDF berkas pendaftaran tidak ditemukan");
  }

  const templateBytes = fs.readFileSync(TEMPLATE_PATH);
  const pdfDoc = await PDFDocument.load(templateBytes);
  const page = pdfDoc.getPage(0);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const values = buildPdfFieldValues(klien);

  for (const placeholder of PLACEHOLDERS) {
    const text = values[placeholder.key] || FALLBACK_VALUE;

    page.drawRectangle({
      x: placeholder.x - 2,
      y: placeholder.y - 1,
      width: placeholder.width + 4,
      height: placeholder.height,
      color: rgb(1, 1, 1),
    });

    if (placeholder.key === "alamat") {
      const fontSize = fitText({
        text,
        font,
        fontSize: placeholder.size,
        maxWidth: placeholder.width,
      });
      const lines = wrapText({
        text,
        font,
        fontSize,
        maxWidth: placeholder.width,
      }).slice(0, 2);

      lines.forEach((line, index) => {
        page.drawText(line, {
          x: placeholder.x,
          y: placeholder.y + 10 - index * (fontSize + 2),
          size: fontSize,
          font,
          color: rgb(0, 0, 0),
        });
      });
      continue;
    }

    const fontSize = fitText({
      text,
      font,
      fontSize: placeholder.size,
      maxWidth: placeholder.width,
    });

    page.drawText(text, {
      x: placeholder.x,
      y: placeholder.y + 1,
      size: fontSize,
      font,
      color: rgb(0, 0, 0),
    });
  }

  return {
    bytes: await pdfDoc.save(),
    fileName: `${sanitizeFileName(klien.nama)} - berkas pendaftaran.pdf`,
  };
};

module.exports = {
  generateKlienRegistrationPdf,
};
