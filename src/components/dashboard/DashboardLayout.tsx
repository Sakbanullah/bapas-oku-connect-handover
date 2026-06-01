import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import DashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "./DashboardHeader";

const ROUTE_ROLE_MAP: Record<string, string[]> = {
  "/dashboard": ["admin"],
  "/dashboard/pegawai": ["admin"],
  "/dashboard/klien": ["admin"],
  "/dashboard/registrasi-klien": ["admin"],
  "/dashboard/wajib-lapor": ["admin"],
  "/dashboard/buku-tamu": ["admin"],
  "/dashboard/berita": ["admin", "operator"],
  "/dashboard/survey-carousel": ["admin"],
  "/dashboard/jobs": ["admin"],
  "/dashboard/surat-keluar": ["admin", "petugas_surat"],
  "/dashboard/surat-masuk": ["admin", "petugas_surat"],
  "/dashboard/buku-surat": ["admin"],
  "/dashboard/kode-tipe": ["admin"],
  "/dashboard/export": ["admin", "petugas_surat"],
  "/dashboard/activity-log": ["admin"],
  "/dashboard/profile": ["admin", "operator", "petugas_surat"],
};

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { pathname } = useLocation();

  if (!isAuthenticated) return <Navigate to="/portal-auth-bapas" replace />;

  const normalizedPath = pathname.replace(/\/$/, "");
  const allowedRoles = ROUTE_ROLE_MAP[normalizedPath];

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    if (user.role === "petugas_surat") {
      return <Navigate to="/dashboard/surat-keluar" replace />;
    } else if (user.role === "operator") {
      return <Navigate to="/dashboard/berita" replace />;
    } else {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <DashboardSidebar isCollapsed={isCollapsed} />
      <div className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        <DashboardHeader
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
        />
        <main className="flex-1 min-w-0 overflow-x-hidden overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
