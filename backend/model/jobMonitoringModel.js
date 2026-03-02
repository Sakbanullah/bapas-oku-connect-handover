const db = require("../db");
const dbPromise = db.promise();

const JobMonitoring = {
  getAll: async () => {
    const [rows] = await dbPromise.query(
      `SELECT
        id,
        title,
        description,
        assigned_to AS assignedTo,
        assigned_by AS assignedBy,
        status,
        priority,
        DATE_FORMAT(due_date, '%Y-%m-%d') AS dueDate,
        DATE_FORMAT(completed_at, '%Y-%m-%d') AS completedAt,
        DATE_FORMAT(created_at, '%Y-%m-%d') AS createdAt
      FROM job_monitoring
      ORDER BY due_date DESC, id DESC`,
    );
    return rows;
  },

  getById: async (id) => {
    const [rows] = await dbPromise.query(
      `SELECT
        id,
        title,
        description,
        assigned_to AS assignedTo,
        assigned_by AS assignedBy,
        status,
        priority,
        DATE_FORMAT(due_date, '%Y-%m-%d') AS dueDate,
        DATE_FORMAT(completed_at, '%Y-%m-%d') AS completedAt,
        DATE_FORMAT(created_at, '%Y-%m-%d') AS createdAt
      FROM job_monitoring
      WHERE id = ?
      LIMIT 1`,
      [id],
    );
    return rows[0];
  },

  create: async (data) => {
    const { title, description, assignedTo, assignedBy, status, priority, dueDate } = data;

    const [result] = await dbPromise.query(
      `INSERT INTO job_monitoring
        (title, description, assigned_to, assigned_by, status, priority, due_date, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        title,
        description || "",
        assignedTo,
        assignedBy || null,
        status || "pending",
        priority || "medium",
        dueDate,
      ],
    );

    return result.insertId;
  },

  update: async (id, data) => {
    const fields = [];
    const values = [];

    if (data.title !== undefined) {
      fields.push("title = ?");
      values.push(data.title);
    }
    if (data.description !== undefined) {
      fields.push("description = ?");
      values.push(data.description);
    }
    if (data.assignedTo !== undefined) {
      fields.push("assigned_to = ?");
      values.push(data.assignedTo);
    }
    if (data.assignedBy !== undefined) {
      fields.push("assigned_by = ?");
      values.push(data.assignedBy);
    }
    if (data.status !== undefined) {
      fields.push("status = ?");
      values.push(data.status);
      if (data.status === "completed") {
        fields.push("completed_at = NOW()");
      } else {
        fields.push("completed_at = NULL");
      }
    }
    if (data.priority !== undefined) {
      fields.push("priority = ?");
      values.push(data.priority);
    }
    if (data.dueDate !== undefined) {
      fields.push("due_date = ?");
      values.push(data.dueDate);
    }

    if (fields.length === 0) return;

    values.push(id);
    await dbPromise.query(
      `UPDATE job_monitoring
       SET ${fields.join(", ")}
       WHERE id = ?`,
      values,
    );
  },

  delete: async (id) => {
    await dbPromise.query("DELETE FROM job_monitoring WHERE id = ?", [id]);
  },

  deleteByAssignedPegawai: async (pegawaiId, pegawaiNama) => {
    const [result] = await dbPromise.query(
      `DELETE FROM job_monitoring
       WHERE assigned_to = ?
          OR CAST(assigned_to AS CHAR) = ?`,
      [pegawaiId, String(pegawaiNama || "").trim()],
    );
    return result.affectedRows || 0;
  },
};

module.exports = JobMonitoring;
