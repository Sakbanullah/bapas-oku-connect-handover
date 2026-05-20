const fs = require("fs");
const path = require("path");
const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");

const TEMPLATE_PATH = path.join(
  __dirname,
  "..",
  "format penerimaan klien.pdf",
);

const FALLBACK_VALUE = "-";
const LINE_HEIGHT = 14;
const MIN_FONT_SIZE = 8;
const DETAIL_SECTION = {
  left: 88,
  top: 383,
  width: 405,
  rowGap: 8,
  baseLineHeight: 14,
  sectionPaddingY: 8,
  backgroundPaddingX: 10,
  backgroundPaddingY: 10,
  columns: {
    number: 26,
    label: 130,
    colon: 16,
    gapAfterColon: 10,
  },
};
const DETAIL_ROWS = [
  { number: "1.", label: "Nama", key: "nama", fontSize: 11, maxLines: 3 },
  { number: "2.", label: "Jenis Kelamin", key: "jenisKelamin", fontSize: 11, maxLines: 2 },
  { number: "3.", label: "No. Register", key: "nomorRegister", fontSize: 10, maxLines: 2 },
  { number: "4.", label: "Masa Bimbingan", key: "masaBimbingan", fontSize: 11, maxLines: 2 },
  { number: "5.", label: "Alamat", key: "alamat", fontSize: 10, maxLines: 4 },
  { number: "6.", label: "No.Telp /HP", key: "nomorHpKlien", fontSize: 11, maxLines: 2 },
  { number: "7.", label: "Nama PK", key: "namaPk", fontSize: 11, maxLines: 2 },
];
const SIMPLE_TABLE_DEFAULTS = {
  rowGap: 6,
  baseLineHeight: 14,
  backgroundPaddingX: 6,
  backgroundPaddingY: 6,
  lineGap: 12,
  minFontSize: MIN_FONT_SIZE,
  columns: {
    label: 110,
    colon: 16,
    gapAfterColon: 8,
  },
};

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
  const alamatLengkap = String(
    klien.alamat_lengkap || klien.alamatLengkap || klien.alamat || "",
  )
    .replace(/\s+/g, " ")
    .trim();

  if (alamatLengkap) {
    return alamatLengkap;
  }

  const parts = [klien.kelurahan, klien.kecamatan, klien.kabupaten]
    .map((part) => String(part || "").trim())
    .filter(Boolean);

  return parts.length > 0 ? parts.join(", ") : FALLBACK_VALUE;
};

const formatDateToIndo = (value) => {
  if (!value) return FALLBACK_VALUE;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return normalizeText(value);

  return date.toLocaleDateString("id-ID");
};

const formatKategoriKlien = (value) => {
  const normalized = String(value || "").trim().toUpperCase();

  if (normalized === "BKD" || normalized === "DEWASA") return "DEWASA";
  if (normalized === "BKA" || normalized === "ANAK") return "ANAK";

  return normalizeText(value);
};

const formatMasaBimbingan = (klien) => normalizeText(klien.masa_pembimbingan);

const sanitizeFileName = (value) =>
  String(value || "berkas-pendaftaran")
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const splitLongWord = ({ word, font, fontSize, maxWidth }) => {
  const parts = [];
  let current = "";

  for (const char of String(word)) {
    const candidate = current + char;
    if (current && font.widthOfTextAtSize(candidate, fontSize) > maxWidth) {
      parts.push(current);
      current = char;
      continue;
    }

    current = candidate;
  }

  if (current) {
    parts.push(current);
  }

  return parts.length > 0 ? parts : [word];
};

const wrapText = ({ text, font, fontSize, maxWidth }) => {
  const normalized = String(text).replace(/\s+/g, " ").trim();
  const rawWords = normalized ? normalized.split(" ") : [FALLBACK_VALUE];
  const words = rawWords.flatMap((word) => {
    if (font.widthOfTextAtSize(word, fontSize) <= maxWidth) {
      return [word];
    }

    return splitLongWord({ word, font, fontSize, maxWidth });
  });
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
  tanggalLahir: formatDateToIndo(klien.tanggal_lahir),
  kategoriKlien: formatKategoriKlien(klien.type || klien.kategori_klien),
  perkara: normalizeText(klien.perkara || klien.tindak_pidana),
  uptAsal: normalizeText(klien.upt_asal),
  masaBimbingan: formatMasaBimbingan(klien),
  pekerjaan: normalizeText(klien.pekerjaan_semula),
});

const drawText = (page, font, text, config) => {
  const {
    x,
    y,
    width,
    size = 11,
    maxLines = 1,
    clearHeight = LINE_HEIGHT + 4,
    clearPadding = 3,
    clearWidth = null,
    lineGap = LINE_HEIGHT,
    minFontSize = MIN_FONT_SIZE,
  } = config;

  const measured = measureWrappedText({
    text,
    font,
    preferredSize: size,
    maxWidth: width,
    maxLines,
    minFontSize,
  });
  const lineHeight = Math.max(lineGap, measured.fontSize + 3);
  const renderedHeight = Math.max(clearHeight, measured.lines.length * lineHeight);

  page.drawRectangle({
    x: x - clearPadding,
    y: y - renderedHeight + 4,
    width: (clearWidth || width) + clearPadding * 2,
    height: renderedHeight,
    color: rgb(1, 1, 1),
  });

  measured.lines.forEach((line, index) => {
    page.drawText(line, {
      x,
      y: y - index * lineHeight,
      size: measured.fontSize,
      font,
      color: rgb(0, 0, 0),
    });
  });
};

const drawField = (page, font, text, config) => {
  drawText(page, font, normalizeText(text), config);
};

const measureWrappedText = ({
  text,
  font,
  preferredSize,
  maxWidth,
  maxLines,
  minFontSize = MIN_FONT_SIZE,
}) => {
  let fontSize = preferredSize;
  let lines = wrapText({ text, font, fontSize, maxWidth });

  while (fontSize > minFontSize && lines.length > maxLines) {
    fontSize -= 0.5;
    lines = wrapText({ text, font, fontSize, maxWidth });
  }

  return {
    fontSize,
    lines: lines.slice(0, maxLines),
  };
};

const drawDetailSection = (page, font, values) => {
  const {
    left,
    top,
    width,
    rowGap,
    baseLineHeight,
    sectionPaddingY,
    backgroundPaddingX,
    backgroundPaddingY,
    columns,
  } = DETAIL_SECTION;

  const valueX =
    left +
    columns.number +
    columns.label +
    columns.colon +
    columns.gapAfterColon;
  const valueWidth =
    width -
    columns.number -
    columns.label -
    columns.colon -
    columns.gapAfterColon;

  const rows = DETAIL_ROWS.map((row) => {
    const value = values[row.key] || FALLBACK_VALUE;
    const measured = measureWrappedText({
      text: value,
      font,
      preferredSize: row.fontSize,
      maxWidth: valueWidth,
      maxLines: row.maxLines,
    });
    const lineHeight = Math.max(baseLineHeight, measured.fontSize + 3);

    return {
      ...row,
      value,
      lineHeight,
      lines: measured.lines,
      fontSize: measured.fontSize,
      rowHeight: measured.lines.length * lineHeight,
    };
  });

  const contentHeight =
    rows.reduce((total, row) => total + row.rowHeight, 0) +
    rowGap * (rows.length - 1);

  page.drawRectangle({
    x: left - backgroundPaddingX,
    y: top - contentHeight - backgroundPaddingY,
    width: width + backgroundPaddingX * 2,
    height: contentHeight + backgroundPaddingY + sectionPaddingY,
    color: rgb(1, 1, 1),
  });

  let currentY = top;

  rows.forEach((row) => {
    const textY = currentY - row.fontSize;

    page.drawText(row.number, {
      x: left,
      y: textY,
      size: row.fontSize,
      font,
      color: rgb(0, 0, 0),
    });

    page.drawText(row.label, {
      x: left + columns.number,
      y: textY,
      size: row.fontSize,
      font,
      color: rgb(0, 0, 0),
    });

    page.drawText(":", {
      x: left + columns.number + columns.label,
      y: textY,
      size: row.fontSize,
      font,
      color: rgb(0, 0, 0),
    });

    row.lines.forEach((line, index) => {
      page.drawText(line, {
        x: valueX,
        y: textY - index * row.lineHeight,
        size: row.fontSize,
        font,
        color: rgb(0, 0, 0),
      });
    });

    currentY -= row.rowHeight + rowGap;
  });
};

const drawSimpleTableSection = (page, font, values, config) => {
  const {
    left,
    top,
    width,
    rows,
    rowGap = SIMPLE_TABLE_DEFAULTS.rowGap,
    baseLineHeight = SIMPLE_TABLE_DEFAULTS.baseLineHeight,
    backgroundPaddingX = SIMPLE_TABLE_DEFAULTS.backgroundPaddingX,
    backgroundPaddingY = SIMPLE_TABLE_DEFAULTS.backgroundPaddingY,
    lineGap = SIMPLE_TABLE_DEFAULTS.lineGap,
    minFontSize = SIMPLE_TABLE_DEFAULTS.minFontSize,
    columns: columnOverrides = {},
  } = config;

  const columns = {
    ...SIMPLE_TABLE_DEFAULTS.columns,
    ...columnOverrides,
  };

  const valueX =
    left + columns.label + columns.colon + columns.gapAfterColon;
  const valueWidth =
    width - columns.label - columns.colon - columns.gapAfterColon;

  const measuredRows = rows.map((row) => {
    const measured = measureWrappedText({
      text: values[row.key] || FALLBACK_VALUE,
      font,
      preferredSize: row.fontSize || 11,
      maxWidth: row.valueWidth || valueWidth,
      maxLines: row.maxLines || 2,
      minFontSize: row.minFontSize || minFontSize,
    });
    const rowLineGap = row.lineGap || lineGap;
    const rowLineHeight = Math.max(baseLineHeight, rowLineGap, measured.fontSize + 3);

    return {
      ...row,
      fontSize: measured.fontSize,
      lines: measured.lines,
      lineHeight: rowLineHeight,
      rowHeight: Math.max(row.minHeight || 0, measured.lines.length * rowLineHeight),
    };
  });

  const contentHeight =
    measuredRows.reduce((sum, row) => sum + row.rowHeight, 0) +
    rowGap * Math.max(0, measuredRows.length - 1);

  page.drawRectangle({
    x: left - backgroundPaddingX,
    y: top - contentHeight - backgroundPaddingY,
    width: width + backgroundPaddingX * 2,
    height: contentHeight + backgroundPaddingY * 2,
    color: rgb(1, 1, 1),
  });

  let currentY = top;

  measuredRows.forEach((row) => {
    const textY = currentY - row.fontSize;
    const rowValueX = row.valueX || valueX;

    page.drawText(row.label, {
      x: row.labelX || left,
      y: textY,
      size: row.fontSize,
      font,
      color: rgb(0, 0, 0),
    });

    page.drawText(":", {
      x: row.colonX || left + columns.label,
      y: textY,
      size: row.fontSize,
      font,
      color: rgb(0, 0, 0),
    });

    row.lines.forEach((line, index) => {
      page.drawText(line, {
        x: rowValueX,
        y: textY - index * row.lineHeight,
        size: row.fontSize,
        font,
        color: rgb(0, 0, 0),
      });
    });

    currentY -= row.rowHeight + rowGap;
  });
};

const generateKlienRegistrationPdf = async (klien) => {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error("Template PDF berkas pendaftaran tidak ditemukan");
  }

  const templateBytes = fs.readFileSync(TEMPLATE_PATH);
  const pdfDoc = await PDFDocument.load(templateBytes);
  const page = pdfDoc.getPage(0);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const values = buildPdfFieldValues(klien);

  drawDetailSection(page, font, values);

  const sidikJariPage = pdfDoc.getPage(1);
  drawSimpleTableSection(sidikJariPage, font, values, {
    left: 74,
    top: 675,
    width: 255,
    columns: {
      label: 72,
      colon: 12,
      gapAfterColon: 5,
    },
    rows: [
      { label: "Nama", key: "nama", fontSize: 10, maxLines: 2, minHeight: 24 },
      { label: "Kelamin", key: "jenisKelamin", fontSize: 10, maxLines: 2, minHeight: 18 },
    ],
  });

  const verificationPage = pdfDoc.getPage(4);
  drawSimpleTableSection(verificationPage, font, values, {
    left: 230,
    top: 644,
    width: 282,
    columns: {
      label: 64,
      colon: 12,
      gapAfterColon: 6,
    },
    rows: [
      { label: "Nama", key: "nama", fontSize: 11, maxLines: 2, minHeight: 24 },
      { label: "Kategori", key: "kategoriKlien", fontSize: 11, maxLines: 1, minHeight: 16 },
    ],
  });

  const hadirPage = pdfDoc.getPage(5);
  drawSimpleTableSection(hadirPage, font, values, {
    left: 162,
    top: 642,
    width: 286,
    columns: {
      label: 60,
      colon: 12,
      gapAfterColon: 6,
    },
    rows: [
      { label: "Nama", key: "nama", fontSize: 11, maxLines: 2, minHeight: 24 },
      { label: "Register", key: "nomorRegister", fontSize: 11, maxLines: 2, minHeight: 16 },
      { label: "Kategori", key: "kategoriKlien", fontSize: 11, maxLines: 1, minHeight: 16 },
    ],
  });

  const gratisPage = pdfDoc.getPage(6);
  drawSimpleTableSection(gratisPage, font, values, {
    left: 157,
    top: 592,
    width: 335,
    columns: {
      label: 76,
      colon: 12,
      gapAfterColon: 7,
    },
    rows: [
      { label: "Nama", key: "nama", fontSize: 11, maxLines: 2, minHeight: 24 },
      { label: "Lahir", key: "tanggalLahir", fontSize: 10, maxLines: 1, minHeight: 16 },
      { label: "Perkara", key: "perkara", fontSize: 10, maxLines: 2, minHeight: 24 },
      { label: "UPT", key: "uptAsal", fontSize: 10, maxLines: 2, minHeight: 24 },
      { label: "Alamat", key: "alamat", fontSize: 9, maxLines: 3, minHeight: 34, lineGap: 12 },
    ],
  });

  const pernyataanPage = pdfDoc.getPage(7);
  drawSimpleTableSection(pernyataanPage, font, values, {
    left: 149,
    top: 664,
    width: 320,
    columns: {
      label: 72,
      colon: 12,
      gapAfterColon: 7,
    },
    rows: [
      { label: "Nama", key: "nama", fontSize: 11, maxLines: 2, minHeight: 24 },
      { label: "Lahir", key: "tanggalLahir", fontSize: 11, maxLines: 1, minHeight: 16 },
      { label: "Kelamin", key: "jenisKelamin", fontSize: 11, maxLines: 2, minHeight: 20 },
      { label: "Kerja", key: "pekerjaan", fontSize: 11, maxLines: 2, minHeight: 24 },
      { label: "Alamat", key: "alamat", fontSize: 9, maxLines: 3, minHeight: 34, lineGap: 12 },
      { label: "No. HP", key: "nomorHpKlien", fontSize: 11, maxLines: 2, minHeight: 20 },
    ],
  });

  return {
    bytes: await pdfDoc.save(),
    fileName: `${sanitizeFileName(klien.nama)} - berkas pendaftaran.pdf`,
  };
};

module.exports = {
  generateKlienRegistrationPdf,
};
