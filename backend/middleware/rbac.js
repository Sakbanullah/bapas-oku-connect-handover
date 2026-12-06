// Single source of truth for role -> module access. Mirrors src/lib/rbac.ts.
const ADMINS = ["admin"];
const ADMINS_OPERATOR = ["admin", "operator"];
const ADMINS_SURAT = ["admin", "petugas_surat"];

const MODULE_ACCESS = {
  suratMasuk: ADMINS_SURAT,
  suratKeluar: ADMINS_SURAT,
  bukuSurat: ADMINS,
  kodeTipe: ADMINS,
  pegawai: ADMINS,
  klien: ADMINS,
  registrasiKlien: ADMINS,
  wajibLapor: ADMINS,
  bukuTamu: ADMINS,
  berita: ADMINS_OPERATOR,
  surveyCarousel: ADMINS,
  activityLog: ADMINS,
  exports: ADMINS_SURAT,
  profile: ["admin", "operator", "petugas_surat"],
};

// requireRole(module) -> middleware. Run after authMiddleware.
const requireRole = (module) => (req, res, next) => {
  const allowed = MODULE_ACCESS[module];
  if (!allowed) {
    console.error(`requireRole: unknown module "${module}"`);
    return res.status(500).json({ message: "Konfigurasi role tidak valid" });
  }
  if (!req.user || !allowed.includes(req.user.role)) {
    return res.status(403).json({ message: "Akses ditolak. Role tidak diizinkan." });
  }
  next();
};

module.exports = { MODULE_ACCESS, requireRole };
