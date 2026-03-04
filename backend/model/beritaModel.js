const db = require("../db");
const dbPromise = db.promise();

const isMissingViewCountColumn = (err) =>
  err?.code === "ER_BAD_FIELD_ERROR" &&
  String(err?.sqlMessage || "").includes("view_count");

let ensureViewCountColumnPromise = null;
const ensureViewCountColumn = async () => {
  if (!ensureViewCountColumnPromise) {
    ensureViewCountColumnPromise = dbPromise
      .query(
        "ALTER TABLE berita ADD COLUMN view_count INT NOT NULL DEFAULT 0 AFTER share_count",
      )
      .catch((err) => {
        // Another process may have created the column first.
        if (err?.code !== "ER_DUP_FIELDNAME") throw err;
      });
  }
  await ensureViewCountColumnPromise;
};

const withViewCountFallback = async (queryWithView, queryWithoutView) => {
  try {
    const [rows] = await dbPromise.query(queryWithView.sql, queryWithView.params || []);
    return rows;
  } catch (err) {
    if (!isMissingViewCountColumn(err)) throw err;
    await ensureViewCountColumn();
    const [rows] = await dbPromise.query(queryWithView.sql, queryWithView.params || []);
    return rows;
  }
};

const Berita = {
  getAll: async () => {
    const rows = await withViewCountFallback(
      {
        sql: `SELECT
        id,
        judul,
        isi,
        tanggal,
        gambar,
        COALESCE(like_count, 0) AS likeCount,
        COALESCE(share_count, 0) AS shareCount,
        COALESCE(view_count, 0) AS viewCount,
        created_at
      FROM berita
      ORDER BY tanggal DESC, id DESC`,
      },
      {
        sql: `SELECT
        id,
        judul,
        isi,
        tanggal,
        gambar,
        COALESCE(like_count, 0) AS likeCount,
        COALESCE(share_count, 0) AS shareCount,
        created_at
      FROM berita
      ORDER BY tanggal DESC, id DESC`,
      },
    );
    return rows;
  },

  getById: async (id) => {
    const rows = await withViewCountFallback(
      {
        sql: `SELECT
        id,
        judul,
        isi,
        tanggal,
        gambar,
        COALESCE(like_count, 0) AS likeCount,
        COALESCE(share_count, 0) AS shareCount,
        COALESCE(view_count, 0) AS viewCount,
        created_at
      FROM berita
      WHERE id = ? LIMIT 1`,
        params: [id],
      },
      {
        sql: `SELECT
        id,
        judul,
        isi,
        tanggal,
        gambar,
        COALESCE(like_count, 0) AS likeCount,
        COALESCE(share_count, 0) AS shareCount,
        created_at
      FROM berita
      WHERE id = ? LIMIT 1`,
        params: [id],
      },
    );
    return rows[0];
  },

  create: async (data) => {
    const { judul, isi, tanggal, gambar } = data;
    const [result] = await dbPromise.query(
      `INSERT INTO berita (judul, isi, tanggal, gambar, created_at) VALUES (?, ?, ?, ?, NOW())`,
      [judul, isi, tanggal, gambar || null],
    );
    return result.insertId;
  },

  update: async (id, data) => {
    const fields = [];
    const values = [];

    if (data.judul !== undefined) {
      fields.push("judul = ?");
      values.push(data.judul);
    }
    if (data.isi !== undefined) {
      fields.push("isi = ?");
      values.push(data.isi);
    }
    if (data.tanggal !== undefined) {
      fields.push("tanggal = ?");
      values.push(data.tanggal);
    }
    if (data.gambar !== undefined) {
      fields.push("gambar = ?");
      values.push(data.gambar);
    }

    if (fields.length === 0) return;

    values.push(id);
    const sql = `UPDATE berita SET ${fields.join(", ")} WHERE id = ?`;
    await dbPromise.query(sql, values);
  },

  delete: async (id) => {
    await dbPromise.query("DELETE FROM berita WHERE id = ?", [id]);
  },

  incrementLike: async (id) => {
    await dbPromise.query(
      "UPDATE berita SET like_count = COALESCE(like_count, 0) + 1 WHERE id = ?",
      [id],
    );
  },

  decrementLike: async (id) => {
    await dbPromise.query(
      "UPDATE berita SET like_count = GREATEST(COALESCE(like_count, 0) - 1, 0) WHERE id = ?",
      [id],
    );
  },

  incrementShare: async (id) => {
    await dbPromise.query(
      "UPDATE berita SET share_count = COALESCE(share_count, 0) + 1 WHERE id = ?",
      [id],
    );
  },

  incrementView: async (id) => {
    try {
      await dbPromise.query(
        "UPDATE berita SET view_count = COALESCE(view_count, 0) + 1 WHERE id = ?",
        [id],
      );
    } catch (err) {
      if (!isMissingViewCountColumn(err)) throw err;
      await ensureViewCountColumn();
      await dbPromise.query(
        "UPDATE berita SET view_count = COALESCE(view_count, 0) + 1 WHERE id = ?",
        [id],
      );
    }
  },
};

module.exports = Berita;
