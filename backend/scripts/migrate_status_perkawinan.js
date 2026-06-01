const db = require('../db');

const migrate = async () => {
  const dbPromise = db.promise();

  try {
    console.log('[migrate] Starting migration for klien.status_perkawinan');
    await dbPromise.query("ALTER TABLE klien MODIFY COLUMN status_perkawinan VARCHAR(128) DEFAULT NULL");
    console.log('[migrate] Converted klien.status_perkawinan to VARCHAR');

    await dbPromise.query("UPDATE klien SET status_perkawinan = REPLACE(status_perkawinan, '_', ' ') WHERE status_perkawinan LIKE '%\\_%'");
    console.log('[migrate] Replaced underscores in klien.status_perkawinan');

    await dbPromise.query("ALTER TABLE klien MODIFY COLUMN status_perkawinan ENUM('BELUM KAWIN','KAWIN','CERAI HIDUP','CERAI MATI') DEFAULT NULL");
    console.log('[migrate] Converted klien.status_perkawinan back to ENUM');
  } catch (err) {
    console.error('[migrate] Error migrating klien.status_perkawinan:', err && err.stack ? err.stack : err);
  }

  try {
    console.log('[migrate] Starting migration for registrasi_klien_online.status_perkawinan');
    // Make column VARCHAR nullable first to allow UPDATEs when NULL values exist
    await dbPromise.query("ALTER TABLE registrasi_klien_online MODIFY COLUMN status_perkawinan VARCHAR(128) DEFAULT NULL");
    console.log('[migrate] Converted registrasi_klien_online.status_perkawinan to VARCHAR (nullable)');

    await dbPromise.query("UPDATE registrasi_klien_online SET status_perkawinan = REPLACE(status_perkawinan, '_', ' ') WHERE status_perkawinan LIKE '%\\_%'");
    console.log('[migrate] Replaced underscores in registrasi_klien_online.status_perkawinan');

    // Set any NULL or empty values to a safe default before converting to NOT NULL ENUM
    await dbPromise.query("UPDATE registrasi_klien_online SET status_perkawinan = 'BELUM KAWIN' WHERE status_perkawinan IS NULL OR TRIM(status_perkawinan) = ''");
    console.log('[migrate] Set NULL/empty registrasi_klien_online.status_perkawinan to BELUM KAWIN');

    await dbPromise.query("ALTER TABLE registrasi_klien_online MODIFY COLUMN status_perkawinan ENUM('BELUM KAWIN','KAWIN','CERAI HIDUP','CERAI MATI') NOT NULL");
    console.log('[migrate] Converted registrasi_klien_online.status_perkawinan back to ENUM');
  } catch (err) {
    console.error('[migrate] Error migrating registrasi_klien_online.status_perkawinan:', err && err.stack ? err.stack : err);
  }

  // Close connection
  db.end((err) => {
    if (err) console.error('[migrate] Error closing DB connection:', err);
    else console.log('[migrate] DB connection closed');
    process.exit(0);
  });
};

migrate();
