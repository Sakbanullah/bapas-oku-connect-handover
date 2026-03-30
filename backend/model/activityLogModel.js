const db = require("../db");
const dbPromise = db.promise();

const getModuleColumnMeta = async () => {
  const [rows] = await dbPromise.query(
    `SELECT COLUMN_TYPE, IS_NULLABLE, COLUMN_DEFAULT
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE()
       AND TABLE_NAME = 'activity_logs'
       AND COLUMN_NAME = 'module'`,
  );
  return rows[0];
};

const parseEnumValues = (columnType) => {
  if (!columnType) return [];
  const match = String(columnType).match(/^enum\((.*)\)$/i);
  if (!match) return [];
  const values = [];
  const regex = /'((?:''|[^'])*)'/g;
  let m;
  while ((m = regex.exec(match[1])) !== null) {
    values.push(m[1].replace(/''/g, "'"));
  }
  return values;
};

const ensureModuleEnumValue = async (value) => {
  const meta = await getModuleColumnMeta();
  if (!meta?.COLUMN_TYPE) return;

  const type = String(meta.COLUMN_TYPE);
  if (!type.toLowerCase().startsWith("enum(")) return;

  const values = parseEnumValues(type);
  if (values.includes(value)) return;

  const nextValues = [...values, value];
  const enumSql = `ENUM(${nextValues.map((v) => db.escape(v)).join(", ")})`;
  const nullSql = meta.IS_NULLABLE === "NO" ? "NOT NULL" : "NULL";
  const defaultSql =
    meta.COLUMN_DEFAULT !== null
      ? ` DEFAULT ${db.escape(meta.COLUMN_DEFAULT)}`
      : "";

  await dbPromise.query(
    `ALTER TABLE activity_logs MODIFY COLUMN module ${enumSql} ${nullSql}${defaultSql}`,
  );
};

const ActivityLog = {
  getAll: async () => {
    const [rows] = await dbPromise.query(
      `SELECT id, user_name AS user, action, module, description, created_at AS createdAt
       FROM activity_logs
       ORDER BY id DESC`,
    );
    return rows;
  },

  create: async (data) => {
    const { user, action, module, description } = data;
    await ensureModuleEnumValue(module);
    try {
      const [result] = await dbPromise.query(
        `INSERT INTO activity_logs (user_name, action, module, description, created_at)
         VALUES (?, ?, ?, ?, NOW())`,
        [user, action, module, description],
      );
      return result.insertId;
    } catch (err) {
      // Retry once after attempting to extend enum if needed
      await ensureModuleEnumValue(module);
      const [result] = await dbPromise.query(
        `INSERT INTO activity_logs (user_name, action, module, description, created_at)
         VALUES (?, ?, ?, ?, NOW())`,
        [user, action, module, description],
      );
      return result.insertId;
    }
  },
};

module.exports = ActivityLog;
