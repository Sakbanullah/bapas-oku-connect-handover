// Single source of truth for role -> module access. Mirrors backend/middleware/rbac.js.
export type Role = "admin" | "operator" | "petugas_surat";

const ADMINS: Role[] = ["admin"];
const ADMINS_OPERATOR: Role[] = ["admin", "operator"];
const ADMINS_SURAT: Role[] = ["admin", "petugas_surat"];

export const MODULE_ACCESS: Record<string, Role[]> = {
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

// Dashboard path -> module. One entry per route in App.tsx.
export const ROUTE_MODULE: Record<string, string> = {
  "/dashboard": "profile",
  "/dashboard/pegawai": "pegawai",
  "/dashboard/klien": "klien",
  "/dashboard/registrasi-klien": "registrasiKlien",
  "/dashboard/wajib-lapor": "wajibLapor",
  "/dashboard/buku-tamu": "bukuTamu",
  "/dashboard/berita": "berita",
  "/dashboard/survey-carousel": "surveyCarousel",
  "/dashboard/surat-keluar": "suratKeluar",
  "/dashboard/surat-masuk": "suratMasuk",
  "/dashboard/buku-surat": "bukuSurat",
  "/dashboard/kode-tipe": "kodeTipe",
  "/dashboard/export": "exports",
  "/dashboard/activity-log": "activityLog",
  "/dashboard/profile": "profile",
};

// operator can only read berita, so DEFAULT_HOME feeds its fallback.
export const DEFAULT_HOME: Record<string, string> = {
  admin: "/dashboard",
  operator: "/dashboard/berita",
  petugas_surat: "/dashboard/surat-keluar",
};

export const homeFor = (role?: string) => DEFAULT_HOME[role || ""] || "/dashboard";

export const canAccess = (role: string | undefined, path: string) => {
  const module = ROUTE_MODULE[path.replace(/\/$/, "")];
  return !module || MODULE_ACCESS[module].includes(role as Role);
};
