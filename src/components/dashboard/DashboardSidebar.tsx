import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard, Newspaper, Users, UserCheck, Briefcase, FileText,
  BookOpen, Tag, Mail, MailOpen, Download, Activity, Shield
} from "lucide-react";
import { cn } from "@/lib/utils";

const DashboardSidebar = () => {
  const { user } = useAuth();
  const { pathname } = useLocation();

  const allMenus = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard", roles: ["admin"] },
    { to: "/dashboard/berita", icon: Newspaper, label: "Berita", roles: ["admin", "operator"] },
    { to: "/dashboard/pegawai", icon: Users, label: "Pegawai", roles: ["admin"] },
    { to: "/dashboard/klien", icon: UserCheck, label: "Klien", roles: ["admin"] },
    { to: "/dashboard/jobs", icon: Briefcase, label: "Job Monitoring", roles: ["admin"] },
    { to: "/dashboard/surat-keluar", icon: Mail, label: "Surat Keluar", roles: ["admin", "petugas_surat"] },
    { to: "/dashboard/surat-masuk", icon: MailOpen, label: "Surat Masuk", roles: ["admin", "petugas_surat"] },
    { to: "/dashboard/buku-surat", icon: BookOpen, label: "Master Buku", roles: ["admin"] },
    { to: "/dashboard/kode-tipe", icon: Tag, label: "Kode Tipe", roles: ["admin"] },
    { to: "/dashboard/export", icon: Download, label: "Export Excel", roles: ["admin", "petugas_surat"] },
    { to: "/dashboard/activity-log", icon: Activity, label: "Activity Log", roles: ["admin"] },
  ];

  const menus = allMenus.filter(m => m.roles.includes(user?.role || ""));

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col shrink-0">
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sidebar-primary flex items-center justify-center">
            <Shield size={20} className="text-sidebar-primary-foreground" />
          </div>
          <div>
            <p className="font-bold text-sm">BAPAS OKU</p>
            <p className="text-xs text-sidebar-foreground/60">Dashboard</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1 overflow-auto">
        {menus.map(m => (
          <Link
            key={m.to}
            to={m.to}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              pathname === m.to
                ? "bg-sidebar-accent text-sidebar-primary"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
            )}
          >
            <m.icon size={18} />
            {m.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default DashboardSidebar;
