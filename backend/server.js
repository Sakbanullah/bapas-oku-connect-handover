const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// koneksi database
const db = require("./db");

// middleware
const authMiddleware = require("./middleware/authMiddleware");

// import route
const suratMasukRoute = require("./route/suratMasukRoute");
const bukuSuratRoute = require("./route/bukuSuratRoute");
const kodeTipeRoute = require("./route/kodeTipeRoute");
const suratKeluarRoute = require("./route/suratKeluarRoute");
const pegawaiRoute = require("./route/pegawaiRoute");
const klienRoute = require("./route/klienRoute");
const beritaRoute = require("./route/beritaRoute");
const surveyCarouselRoute = require("./route/surveyCarouselRoute");
const authRoute = require("./route/authRoute");
const activityLogRoute = require("./route/activityLogRoute");
const jobMonitoringRoute = require("./route/jobMonitoringRoute");
const registrasiKlienRoute = require("./route/registrasiKlienRoute");
const wajibLaporRoute = require("./route/wajibLaporRoute");
const bukuTamuRoute = require("./route/bukuTamuRoute");

dotenv.config();
const app = express();

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));

// Middleware for selective protection: Only POST/PUT/DELETE require auth
// Note: BERITA like/share are POST but should be public
const protectModification = (req, res, next) => {
  if (["PUT", "DELETE"].includes(req.method)) {
    return authMiddleware(req, res, next);
  }

  if (req.method === "POST") {
    const isPublicAction =
      req.path.includes("/like") ||
      req.path.includes("/unlike") ||
      req.path.includes("/share") ||
      req.path.includes("/view");
    if (!isPublicAction) {
      return authMiddleware(req, res, next);
    }
  }
  next();
};

// API routes
// protected fully
app.use("/api/surat-masuk", authMiddleware, suratMasukRoute);
app.use("/api/bukusurat", authMiddleware, bukuSuratRoute);
app.use("/api/tipe-surat", authMiddleware, kodeTipeRoute);
app.use("/api/surat-keluar", authMiddleware, suratKeluarRoute);
app.use("/api/activity-logs", authMiddleware, activityLogRoute);
app.use("/api/job-monitoring", authMiddleware, jobMonitoringRoute);

// partial protection (publicly readable lists on landing page)
app.use("/api/pegawai", protectModification, pegawaiRoute);
app.use("/api/klien", protectModification, klienRoute);
app.use("/api/berita", protectModification, beritaRoute);
app.use("/api/survey-carousel", protectModification, surveyCarouselRoute);
app.use("/api/registrasi-klien", registrasiKlienRoute);
app.use("/api/wajib-lapor", wajibLaporRoute);
app.use("/api/buku-tamu", bukuTamuRoute);

// Auth bypass
app.use("/api/auth", authRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
