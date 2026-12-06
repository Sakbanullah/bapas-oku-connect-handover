const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// koneksi database
const db = require("./db");

// middleware
const authMiddleware = require("./middleware/authMiddleware");
const { requireRole } = require("./middleware/rbac");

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

// API routes. Every write requires auth; the matching role is enforced by requireRole.
// Read-only public routes (landing page) opt out of authMiddleware per-route inside each router.
app.use("/api/surat-masuk", authMiddleware, requireRole("suratMasuk"), suratMasukRoute);
app.use("/api/bukusurat", authMiddleware, requireRole("bukuSurat"), bukuSuratRoute);
app.use("/api/tipe-surat", authMiddleware, requireRole("kodeTipe"), kodeTipeRoute);
app.use("/api/surat-keluar", authMiddleware, requireRole("suratKeluar"), suratKeluarRoute);
app.use("/api/activity-logs", authMiddleware, requireRole("activityLog"), activityLogRoute);

// public GET (landing page) except klien, which is admin-only inside klienRoute
app.use("/api/pegawai", protectModification, requireRole("pegawai"), pegawaiRoute);
app.use("/api/klien", authMiddleware, requireRole("klien"), klienRoute);
app.use("/api/berita", protectModification, beritaRoute);
app.use("/api/survey-carousel", protectModification, surveyCarouselRoute);

// registrasi-klien: public POST only for /public (landing form); everything else admin.
// wajib-lapor & buku-tamu: public POST (landing form), protected GET/DELETE inside the router.
// Public POST /  (landing-page form); every other request needs an admin token.
app.use("/api/registrasi-klien", (req, res, next) => {
  if (req.method === "POST" && req.path === "/") return registrasiKlienRoute(req, res, next);
  authMiddleware(req, res, () =>
    requireRole("registrasiKlien")(req, res, () => registrasiKlienRoute(req, res, next)),
  );
});
app.use("/api/wajib-lapor", wajibLaporRoute);
app.use("/api/buku-tamu", bukuTamuRoute);

// Auth bypass
app.use("/api/auth", authRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
