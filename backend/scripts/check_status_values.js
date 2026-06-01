const db = require('../db');

const inspect = async () => {
  const dbPromise = db.promise();
  try {
    const [rows] = await dbPromise.query("SELECT DISTINCT status_perkawinan AS val, COUNT(*) AS cnt FROM registrasi_klien_online GROUP BY status_perkawinan ORDER BY cnt DESC");
    console.log('[inspect] Distinct status_perkawinan values in registrasi_klien_online:');
    console.table(rows);
  } catch (err) {
    console.error('[inspect] Error querying registrasi_klien_online:', err && err.stack ? err.stack : err);
  } finally {
    db.end(() => process.exit(0));
  }
};

inspect();
