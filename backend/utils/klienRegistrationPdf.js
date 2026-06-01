const fs = require("fs");
const path = require("path");
const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");
const {
  PDFName,
  PDFRawStream,
  decodePDFRawStream,
} = require("pdf-lib/cjs/core");

const TEMPLATE_PATH = path.join(
  __dirname,
  "..",
  "format penerimaan klien.pdf",
);

const FALLBACK_VALUE = "-";
const MIN_FONT_SIZE = 8;
const OUTPUT_FONT_SIZE = 12;

const PLACEHOLDER_FIELD_MAP = {
  Nama_Lengkap_Klien: "nama",
  Jenis_Kelamin: "jenisKelamin",
  Nomor_Register: "nomorRegister",
  Masa_Bimbingan: "masaBimbingan",
  Tempat_Lahir: "tempatLahir",
  Alamat: "alamat",
  Nomor_HP_Klien: "nomorHpKlien",
  Nama_PK: "namaPk",
  Tanggal_Lahir: "tanggalLahir",
  Agama: "agama",
  Pendidikan: "pendidikan",
  Kategori_Klien: "kategoriKlien",
  Perkara: "perkara",
  UPT_Asal: "uptAsal",
  Pekerjaan: "pekerjaan",
  Pekerjaan_Semula: "pekerjaan",
};

const PLACEHOLDER_LAYOUTS = {
  Nama_Lengkap_Klien: { maxLines: 1, widthScale: 2.1 },
  Jenis_Kelamin: { maxLines: 1, widthScale: 1.9 },
  Nomor_Register: { maxLines: 1, widthScale: 1.5 },
  Masa_Bimbingan: { maxLines: 1, widthScale: 1.6 },
  Tempat_Lahir: { maxLines: 1, widthScale: 1.8 },
  Alamat: {
    maxLines: 5,
    useAvailableWidth: true,
  },
  Nomor_HP_Klien: { maxLines: 1, widthScale: 2.1 },
  Nama_PK: { maxLines: 1, widthScale: 2.0 },
  Tanggal_Lahir: { maxLines: 1, widthScale: 1.8 },
  Agama: { maxLines: 1, widthScale: 1.8 },
  Pendidikan: { maxLines: 1, widthScale: 1.8 },
  Kategori_Klien: { maxLines: 1, widthScale: 1.7 },
  Perkara: { maxLines: 4, useAvailableWidth: true },
  UPT_Asal: { maxLines: 2, useAvailableWidth: true },
  Pekerjaan: { maxLines: 4, useAvailableWidth: true },
  Pekerjaan_Semula: { maxLines: 4, useAvailableWidth: true },
};

const PAGE_PLACEHOLDER_LAYOUTS = {
  4: {
    Nama_Lengkap_Klien: { maxLines: 1, useAvailableWidth: true, rightMargin: 72, x: 293.47 },
    Kategori_Klien: { maxLines: 1, useAvailableWidth: true, rightMargin: 72, x: 293.47 },
  },
  6: {
    Nama_Lengkap_Klien: { maxLines: 1, useAvailableWidth: true, rightMargin: 72, x: 237.29 },
    Tanggal_Lahir: { maxLines: 1, useAvailableWidth: true, rightMargin: 72, x: 237.29 },
    Perkara: { maxLines: 2, useAvailableWidth: true, rightMargin: 72, lineGap: 12, x: 237.29 },
    UPT_Asal: { maxLines: 2, useAvailableWidth: true, rightMargin: 72, lineGap: 12, x: 237.29 },
    Alamat: { maxLines: 3, useAvailableWidth: true, rightMargin: 72, lineGap: 12, x: 237.29 },
  },
  7: {
    Nama_Lengkap_Klien: { maxLines: 1, useAvailableWidth: true, rightMargin: 72, x: 224.93 },
    Tanggal_Lahir: { maxLines: 1, useAvailableWidth: true, rightMargin: 72, x: 224.93 },
    Jenis_Kelamin: { maxLines: 1, useAvailableWidth: true, rightMargin: 72, x: 224.93 },
    Pekerjaan_Semula: { maxLines: 1, useAvailableWidth: true, rightMargin: 72, x: 224.93 },
    Nomor_HP_Klien: { maxLines: 1, useAvailableWidth: true, rightMargin: 72, x: 224.93 },
    Alamat: { maxLines: 3, useAvailableWidth: true, rightMargin: 72, lineGap: 12, x: 224.93 },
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

const formatAgama = (value) =>
  normalizeText(value)
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

const parseDateOnly = (value) => {
  if (!value) return null;

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return {
      year: value.getFullYear(),
      month: value.getMonth() + 1,
      day: value.getDate(),
    };
  }

  const text = String(value).trim();
  const ymdMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(text);
  if (ymdMatch) {
    return {
      year: Number(ymdMatch[1]),
      month: Number(ymdMatch[2]),
      day: Number(ymdMatch[3]),
    };
  }

  const dmyMatch = /^(\d{2})-(\d{2})-(\d{4})/.exec(text);
  if (dmyMatch) {
    return {
      year: Number(dmyMatch[3]),
      month: Number(dmyMatch[2]),
      day: Number(dmyMatch[1]),
    };
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
  };
};

const countFullMonths = (startDate, endDate) => {
  if (!startDate || !endDate) return null;

  const monthDifference =
    (endDate.year - startDate.year) * 12 +
    (endDate.month - startDate.month);

  return monthDifference >= 0 ? monthDifference + 1 : null;
};

const formatMasaBimbingan = (klien) => {
  const startDate = parseDateOnly(
    klien.tanggal_pembimbingan_awal || klien.tanggalPembimbinganAwal,
  );
  const endDate = parseDateOnly(
    klien.tanggal_pembimbingan_akhir || klien.tanggalPembimbinganAkhir,
  );
  const months = countFullMonths(startDate, endDate);

  if (months !== null) {
    return String(months);
  }

  return normalizeText(klien.masa_pembimbingan);
};

const sanitizeFileName = (value) =>
  String(value || "berkas-pendaftaran")
    .replace(/[<>:"/\\|?*\u0000-\u001F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const validateKlienForPdf = (klien = {}) => {
  if (!String(klien.nama || klien.nama_lengkap || "").trim()) {
    throw new Error("Nama lengkap klien kosong");
  }
};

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

const measureWrappedText = ({
  text,
  font,
  preferredSize,
  maxWidth,
  maxLines,
}) => {
  const fontSize = preferredSize;
  const lines = wrapText({ text, font, fontSize, maxWidth });

  return {
    fontSize,
    lines: lines.slice(0, maxLines),
    truncated: lines.length > maxLines,
  };
};

const buildPdfFieldValues = (klien) => ({
  nama: normalizeText(klien.nama),
  jenisKelamin: formatJenisKelamin(klien.jenis_kelamin),
  nomorRegister: normalizeText(klien.nomor_register),
  tempatLahir: normalizeText(klien.tempat_lahir),
  alamat: buildAlamat(klien),
  nomorHpKlien: normalizeText(klien.nomor_hp_klien),
  namaPk: normalizeText(klien.nama_pk),
  tanggalLahir: formatDateToIndo(klien.tanggal_lahir),
  agama: formatAgama(klien.agama),
  pendidikan: normalizeText(klien.pendidikan),
  kategoriKlien: formatKategoriKlien(klien.type || klien.kategori_klien),
  perkara: normalizeText(klien.perkara || klien.tindak_pidana),
  uptAsal: normalizeText(klien.upt_asal),
  masaBimbingan: formatMasaBimbingan(klien),
  pekerjaan: normalizeText(klien.pekerjaan_semula),
});

const parsePlaceholderText = (text) => {
  const match = String(text || "")
    .replace(/\s+/g, "")
    .match(/^\$\{([^}]+)\}$/);
  return match ? match[1] : null;
};

const getItemFontSize = (item) =>
  Math.max(
    Math.abs(Number(item?.transform?.[0]) || 0),
    Math.abs(Number(item?.transform?.[3]) || 0),
    Number(item?.height) || 0,
    10,
  );

const getItemX = (item) => Number(item?.transform?.[4] || 0);
const getItemY = (item) => Number(item?.transform?.[5] || 0);
const getItemWidth = (item) => Number(item?.width || 0);
const sameTextLine = (a, b) => Math.abs(getItemY(a) - getItemY(b)) < 3;

const estimateTextOffset = (item, prefix) => {
  const text = String(item?.str || "");
  const width = getItemWidth(item);

  if (!text || !prefix) return 0;

  return width * (prefix.length / text.length);
};

const buildOccurrenceFromItems = (pageIndex, placeholder, items, xOffset = 0) => {
  const firstItem = items[0];
  const firstItemX = getItemX(firstItem);
  const x = Math.min(...items.map(getItemX)) + xOffset;
  const right = Math.max(...items.map((item) => getItemX(item) + getItemWidth(item)));

  return {
    pageIndex,
    placeholder,
    x,
    y: getItemY(firstItem),
    width: Math.max(right - x, getItemWidth(firstItem) - (x - firstItemX)),
    height: Math.max(...items.map((item) => Number(item?.height || getItemFontSize(item)))),
    fontSize: Math.max(...items.map(getItemFontSize)),
  };
};

const findPlaceholderAtItem = (items, startIndex) => {
  const firstItem = items[startIndex];
  const firstText = String(firstItem?.str || "");
  const startOffset = firstText.indexOf("${");

  if (startOffset < 0) return null;

  const xOffset = estimateTextOffset(firstItem, firstText.slice(0, startOffset));
  let combined = firstText.slice(startOffset);
  const occurrenceItems = [firstItem];

  for (let index = startIndex + 1; index < items.length && occurrenceItems.length < 24; index += 1) {
    const item = items[index];

    if (!sameTextLine(firstItem, item)) break;

    combined += String(item?.str || "");
    occurrenceItems.push(item);

    if (combined.includes("}")) break;
  }

  const closingIndex = combined.indexOf("}");
  if (closingIndex < 0) return null;

  const placeholder = parsePlaceholderText(combined.slice(0, closingIndex + 1));
  if (!placeholder || !PLACEHOLDER_FIELD_MAP[placeholder]) return null;

  return {
    placeholder,
    items: occurrenceItems,
    consumed: occurrenceItems.length,
    xOffset,
  };
};

const extractPlaceholderOccurrences = async (templateBytes) => {
  const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(templateBytes),
  }).promise;
  const occurrences = [];

  for (let pageIndex = 0; pageIndex < pdf.numPages; pageIndex += 1) {
    const sourcePage = await pdf.getPage(pageIndex + 1);
    const textContent = await sourcePage.getTextContent();
    const items = textContent.items || [];

    for (let index = 0; index < items.length; index += 1) {
      const item = items[index];
      const text = String(item?.str || "");

      const singlePlaceholder = parsePlaceholderText(text);
      if (singlePlaceholder) {
        occurrences.push(buildOccurrenceFromItems(pageIndex, singlePlaceholder, [item]));
        continue;
      }

      const fragmentedPlaceholder = findPlaceholderAtItem(items, index);
      if (fragmentedPlaceholder) {
        occurrences.push(
          buildOccurrenceFromItems(
            pageIndex,
            fragmentedPlaceholder.placeholder,
            fragmentedPlaceholder.items,
            fragmentedPlaceholder.xOffset,
          ),
        );
        index += fragmentedPlaceholder.consumed - 1;
        continue;
      }

      if (
        text === "${" &&
        items[index + 1] &&
        items[index + 2] &&
        String(items[index + 2].str || "") === "}"
      ) {
        const nameItem = items[index + 1];
        const placeholder = String(nameItem.str || "").trim();

        occurrences.push(buildOccurrenceFromItems(pageIndex, placeholder, [item, nameItem, items[index + 2]]));

        index += 2;
      }
    }
  }

  return occurrences.filter((entry) => {
    const isMapped = PLACEHOLDER_FIELD_MAP[entry.placeholder];
    if (isMapped) {
      console.log(`[PDF Klien] Placeholder ditemukan: \${${entry.placeholder}} halaman ${entry.pageIndex + 1}`);
    } else {
      console.error(`[PDF Klien] Placeholder gagal diganti: \${${entry.placeholder}} tidak memiliki mapping`);
    }
    return isMapped;
  });
};

const decodePdfLiteralText = (text) =>
  String(text || "").replace(/\\([\\()nrtbf])/g, (_, escaped) => {
    const escapes = {
      n: "\n",
      r: "\r",
      t: "\t",
      b: "\b",
      f: "\f",
      "\\": "\\",
      "(": "(",
      ")": ")",
    };
    return escapes[escaped] || escaped;
  });

const collectTextLiterals = (content) => {
  const literals = [];

  for (let index = 0; index < content.length; index += 1) {
    if (content[index] !== "(") continue;

    const start = index + 1;
    let end = start;
    let depth = 1;
    let escaped = false;

    while (end < content.length) {
      const char = content[end];

      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === "(") {
        depth += 1;
      } else if (char === ")") {
        depth -= 1;
        if (depth === 0) break;
      }

      end += 1;
    }

    if (depth === 0) {
      const raw = content.slice(start, end);
      literals.push({
        start,
        end,
        raw,
        text: decodePdfLiteralText(raw),
      });
      index = end;
    }
  }

  return literals;
};

const collectTextShowLiterals = (content) => {
  const literals = [];
  const textArrayRegex = /\[([\s\S]*?)\]\s*TJ/g;
  let match;

  while ((match = textArrayRegex.exec(content))) {
    const arrayBodyStart = match.index + 1;
    const arrayBody = match[1];

    collectTextLiterals(arrayBody).forEach((literal) => {
      literals.push({
        ...literal,
        start: arrayBodyStart + literal.start,
        end: arrayBodyStart + literal.end,
      });
    });
  }

  return literals;
};

const scrubPlaceholderTextInContent = (content) => {
  const placeholders = [];
  const scrubSegmentLiterals = (segment, literals) => {
    const placeholderText = literals
      .map((literal) => literal.text)
      .join("")
      .replace(/\s+/g, "");
    const placeholder = parsePlaceholderText(placeholderText);

    if (!placeholder || !PLACEHOLDER_FIELD_MAP[placeholder]) {
      return segment;
    }

    placeholders.push(placeholder);

    let cleanedSegment = "";
    let cursor = 0;

    literals.forEach((literal) => {
      cleanedSegment += segment.slice(cursor, literal.start);
      cleanedSegment += " ".repeat(literal.raw.length);
      cursor = literal.end;
    });

    cleanedSegment += segment.slice(cursor);
    return cleanedSegment;
  };
  const scrubTextArray = (segment) => scrubSegmentLiterals(segment, collectTextLiterals(segment));

  let scrubbed = content.replace(/\[[\s\S]*?\]\s*TJ/g, scrubTextArray);
  const literals = collectTextShowLiterals(scrubbed);
  const chars = [];

  literals.forEach((literal, literalIndex) => {
    for (let charIndex = 0; charIndex < literal.text.length; charIndex += 1) {
      chars.push({
        char: literal.text[charIndex],
        literalIndex,
        charIndex,
      });
    }
  });

  const compactToOriginal = [];
  let compactText = "";

  chars.forEach((entry, originalIndex) => {
    if (/\s/.test(entry.char)) return;

    compactToOriginal.push(originalIndex);
    compactText += entry.char;
  });

  const charPositionsToBlank = new Map();
  let match;
  const placeholderRegex = /\$\{([^}]+)\}/g;

  while ((match = placeholderRegex.exec(compactText))) {
    const placeholder = match[1];
    if (!PLACEHOLDER_FIELD_MAP[placeholder]) continue;

    placeholders.push(placeholder);

    for (let offset = 0; offset < match[0].length; offset += 1) {
      const originalIndex = compactToOriginal[match.index + offset];
      const entry = chars[originalIndex];
      if (!entry) continue;

      const existing = charPositionsToBlank.get(entry.literalIndex) || new Set();
      existing.add(entry.charIndex);
      charPositionsToBlank.set(entry.literalIndex, existing);
    }
  }

  if (charPositionsToBlank.size > 0) {
    let cleanedContent = "";
    let cursor = 0;

    literals.forEach((literal, literalIndex) => {
      cleanedContent += scrubbed.slice(cursor, literal.start);

      const positions = charPositionsToBlank.get(literalIndex);
      if (!positions) {
        cleanedContent += literal.raw;
      } else {
        cleanedContent += Array.from(literal.raw)
          .map((char, charIndex) => (positions.has(charIndex) ? " " : char))
          .join("");
      }

      cursor = literal.end;
    });

    cleanedContent += scrubbed.slice(cursor);
    scrubbed = cleanedContent;
  }

  return { content: scrubbed, placeholders };
};

const scrubPlaceholdersFromPdfStreams = (pdfDoc) => {
  const replacements = [];

  pdfDoc.context.enumerateIndirectObjects().forEach(([ref, object]) => {
    if (!(object instanceof PDFRawStream)) return;

    let decoded;
    try {
      decoded = Buffer.from(decodePDFRawStream(object).decode()).toString("latin1");
    } catch (error) {
      return;
    }

    const scrubbed = scrubPlaceholderTextInContent(decoded);
    if (scrubbed.placeholders.length === 0) return;

    const dict = object.dict.clone(pdfDoc.context);
    dict.set(PDFName.of("Filter"), PDFName.of("FlateDecode"));
    pdfDoc.context.assign(
      ref,
      PDFRawStream.of(dict, Buffer.from(require("zlib").deflateSync(Buffer.from(scrubbed.content, "latin1")))),
    );

    scrubbed.placeholders.forEach((placeholder) => {
      replacements.push(placeholder);
      console.log(`[PDF Klien] Placeholder berhasil diganti: \${${placeholder}}`);
    });
  });

  return replacements;
};

const findUnresolvedPlaceholders = async (pdfBytes) => {
  const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(pdfBytes),
  }).promise;
  const unresolved = new Set();

  for (let pageIndex = 0; pageIndex < pdf.numPages; pageIndex += 1) {
    const page = await pdf.getPage(pageIndex + 1);
    const textContent = await page.getTextContent();
    const pageText = (textContent.items || [])
      .map((item) => String(item?.str || ""))
      .join("");

    Array.from(pageText.matchAll(/\$\{[^}]*\}/g)).forEach((match) => {
      unresolved.add(match[0]);
    });
  }

  return Array.from(unresolved);
};

const getFieldMaxWidth = (page, occurrence, layout, x) => {
  const rightMargin = layout.rightMargin || 36;
  const availableWidth = Math.max(24, page.getWidth() - x - rightMargin);
  const scaledWidth = Math.max(
    occurrence.width * (layout.widthScale || 1.8),
    occurrence.width + 24,
  );

  return layout.useAvailableWidth
    ? availableWidth
    : Math.min(availableWidth, scaledWidth);
};

const getOccurrenceLayout = (occurrence) => ({
  ...(PLACEHOLDER_LAYOUTS[occurrence.placeholder] || {}),
  ...((PAGE_PLACEHOLDER_LAYOUTS[occurrence.pageIndex] || {})[occurrence.placeholder] || {}),
});

const drawPlaceholderValue = (page, font, occurrence, values) => {
  const fieldKey = PLACEHOLDER_FIELD_MAP[occurrence.placeholder];
  const value = values[fieldKey] || FALLBACK_VALUE;
  const layout = getOccurrenceLayout(occurrence);
  const fieldX = Number.isFinite(layout.x) ? layout.x : occurrence.x;
  const preferredSize = OUTPUT_FONT_SIZE;
  const maxWidth = getFieldMaxWidth(page, occurrence, layout, fieldX);
  const measured = measureWrappedText({
    text: value,
    font,
    preferredSize,
    maxWidth,
    maxLines: layout.maxLines || 1,
  });
  const lineGap = layout.lineGap || Math.max(occurrence.height, measured.fontSize * 1.15);
  const firstLineY = occurrence.y;

  if (measured.truncated) {
    console.error(
      `[PDF Klien] Field ${occurrence.placeholder} terlalu panjang untuk area yang tersedia`,
    );
  }

  measured.lines.forEach((line, index) => {
    page.drawText(line, {
      x: fieldX,
      y: firstLineY - index * lineGap,
      size: measured.fontSize,
      font,
      color: rgb(0, 0, 0),
      maxWidth,
    });
  });
};

const generateKlienRegistrationPdf = async (klien) => {
  validateKlienForPdf(klien);

  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error("Template PDF berkas pendaftaran tidak ditemukan");
  }

  const templateBytes = fs.readFileSync(TEMPLATE_PATH);
  const pdfDoc = await PDFDocument.load(templateBytes);
  const font = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const values = buildPdfFieldValues(klien);
  const placeholderOccurrences = await extractPlaceholderOccurrences(templateBytes);
  const replacedPlaceholders = scrubPlaceholdersFromPdfStreams(pdfDoc);
  placeholderOccurrences.forEach((occurrence) => {
    const page = pdfDoc.getPage(occurrence.pageIndex);
    drawPlaceholderValue(page, font, occurrence, values);
  });

  const bytes = await pdfDoc.save();
  const unresolvedPlaceholders = await findUnresolvedPlaceholders(bytes);

  if (unresolvedPlaceholders.length > 0) {
    console.error(
      `[PDF Klien] Generate dibatalkan. Placeholder belum terganti: ${unresolvedPlaceholders.join(", ")}`,
    );
    throw new Error(
      `Placeholder PDF belum terganti: ${unresolvedPlaceholders.join(", ")}`,
    );
  }

  if (replacedPlaceholders.length === 0 && placeholderOccurrences.length > 0) {
    console.error("[PDF Klien] Placeholder gagal diganti dari stream template PDF");
  }

  console.log(`[PDF Klien] PDF berhasil dibuat untuk klien: ${values.nama}`);

  return {
    bytes,
    fileName: `${sanitizeFileName(klien.nama)} - berkas pendaftaran.pdf`,
  };
};

module.exports = {
  generateKlienRegistrationPdf,
};
