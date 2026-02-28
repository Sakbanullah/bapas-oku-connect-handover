import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard,
  Newspaper,
  Users,
  UserCheck,
  Briefcase,
  FileText,
  BookOpen,
  Tag,
  Mail,
  MailOpen,
  Download,
  Activity,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

const DashboardSidebar = () => {
  const { user } = useAuth();
  const { pathname } = useLocation();

  const menuSections = [
    {
      label: "UTAMA",
      items: [
        {
          to: "/dashboard",
          icon: LayoutDashboard,
          label: "Dashboard",
          roles: ["admin"],
        },
      ],
    },
    {
      label: "DATA & INFORMASI",
      items: [
        {
          to: "/dashboard/pegawai",
          icon: Users,
          label: "Pegawai",
          roles: ["admin"],
        },
        {
          to: "/dashboard/klien",
          icon: UserCheck,
          label: "Klien",
          roles: ["admin"],
        },
        {
          to: "/dashboard/berita",
          icon: Newspaper,
          label: "Berita",
          roles: ["admin", "operator"],
        },
      ],
    },
    {
      label: "OPERASIONAL",
      items: [
        {
          to: "/dashboard/jobs",
          icon: Briefcase,
          label: "Job Monitoring",
          roles: ["admin"],
        },
        {
          to: "/dashboard/surat-keluar",
          icon: Mail,
          label: "Surat Keluar",
          roles: ["admin", "petugas_surat"],
        },
        {
          to: "/dashboard/surat-masuk",
          icon: MailOpen,
          label: "Surat Masuk",
          roles: ["admin", "petugas_surat"],
        },
      ],
    },
    {
      label: "KONFIGURASI",
      items: [
        {
          to: "/dashboard/buku-surat",
          icon: BookOpen,
          label: "Master Buku",
          roles: ["admin"],
        },
        {
          to: "/dashboard/kode-tipe",
          icon: Tag,
          label: "Kode Tipe",
          roles: ["admin"],
        },
      ],
    },
    {
      label: "SISTEM",
      items: [
        {
          to: "/dashboard/export",
          icon: Download,
          label: "Export Excel",
          roles: ["admin", "petugas_surat"],
        },
        {
          to: "/dashboard/activity-log",
          icon: Activity,
          label: "Activity Log",
          roles: ["admin"],
        },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col shrink-0">
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sidebar-primary flex items-center justify-center shadow-lg shadow-sidebar-primary/20">
            <Shield size={20} className="text-sidebar-primary-foreground" />
          </div>
          <div>
            <p className="font-bold text-sm tracking-tight text-sidebar-primary">
              BAPAS OKU
            </p>
            <p className="text-[10px] font-medium text-sidebar-foreground/40 uppercase tracking-widest">
              Connect
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-6 overflow-auto custom-scrollbar">
        {menuSections.map((section, sectionIdx) => {
          const filteredItems = section.items.filter((item) =>
            item.roles.includes(user?.role || ""),
          );

          if (filteredItems.length === 0) return null;

          return (
            <div key={section.label} className="space-y-1">
              <h3 className="px-3 text-[10px] font-bold text-sidebar-foreground/30 mb-2 tracking-widest uppercase">
                {section.label}
              </h3>
              <div className="space-y-1">
                {filteredItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group",
                      pathname === item.to
                        ? "bg-sidebar-primary/10 text-sidebar-primary shadow-sm"
                        : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                    )}
                  >
                    <item.icon
                      size={18}
                      className={cn(
                        "transition-transform duration-200 group-hover:scale-110",
                        pathname === item.to
                          ? "text-sidebar-primary"
                          : "text-sidebar-foreground/40 group-hover:text-sidebar-foreground",
                      )}
                    />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
              {sectionIdx < menuSections.length - 1 && (
                <div className="pt-4 px-3">
                  <div className="h-[1px] bg-sidebar-border/50" />
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default DashboardSidebar;
