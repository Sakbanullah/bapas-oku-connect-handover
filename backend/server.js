const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// koneksi database
const db = require("./db");

// import route
const suratMasukRoute = require("./route/suratMasukRoute");
const bukuSuratRoute = require("./route/bukuSuratRoute");
const kodeTipeRoute = require("./route/kodeTipeRoute");
const suratKeluarRoute = require("./route/suratKeluarRoute");
const pegawaiRoute = require("./route/pegawaiRoute");
const klienRoute = require("./route/klienRoute");
const beritaRoute = require("./route/beritaRoute");
const authRoute = require("./route/authRoute");
const activityLogRoute = require("./route/activityLogRoute");
const jobMonitoringRoute = require("./route/jobMonitoringRoute");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// API routes
app.use("/api/surat-masuk", suratMasukRoute);
app.use("/api/bukusurat", bukuSuratRoute);
app.use("/api/tipe-surat", kodeTipeRoute);
app.use("/api/surat-keluar", suratKeluarRoute);
app.use("/api/pegawai", pegawaiRoute);
app.use("/api/klien", klienRoute);
app.use("/api/berita", beritaRoute);
app.use("/api/auth", authRoute);
app.use("/api/activity-logs", activityLogRoute);
app.use("/api/job-monitoring", jobMonitoringRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
