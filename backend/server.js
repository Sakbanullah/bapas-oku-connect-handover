const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// koneksi database
const db = require("./db");

// import routes
const userRoute = require("./route/userRoute");
const pegawaiRoute = require("./route/pegawaiRoute");
const klienRoute = require("./route/klienRoute");
const jobRoute = require("./route/jobRoute");
const activityLogRoute = require("./route/activityLogRoute");
const kodeTipeRoute = require("./route/kodeTipeRoute");
const suratMasukRoute = require("./route/suratMasukRoute");
const bukuSuratRoute = require("./route/bukuSuratRoute");
const suratKeluarRoute = require("./route/suratKeluarRoute");
const beritaRoute = require("./route/beritaRoute");
const authRoute = require("./route/authRoute");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// API routes
app.use("/api/users", userRoute);
app.use("/api/berita", beritaRoute);
app.use("/api/pegawai", pegawaiRoute);
app.use("/api/klien", klienRoute);
app.use("/api/jobs", jobRoute);
app.use("/api/activity-logs", activityLogRoute);
app.use("/api/kode-tipe", kodeTipeRoute);
app.use("/api/tipe-surat", kodeTipeRoute); // alias for compatibility with dump schema
app.use("/api/surat-masuk", suratMasukRoute);
app.use("/api/bukusurat", bukuSuratRoute);
app.use("/api/surat-keluar", suratKeluarRoute);
app.use("/api/pegawai", pegawaiRoute);
app.use("/api/klien", klienRoute);
app.use("/api/berita", beritaRoute);
app.use("/api/auth", authRoute);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
