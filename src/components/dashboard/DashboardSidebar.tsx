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
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isCollapsed: boolean;
}

const DashboardSidebar = ({ isCollapsed }: SidebarProps) => {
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
    <aside
      className={cn(
        "bg-sidebar text-sidebar-foreground flex flex-col shrink-0 transition-all duration-300 relative",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      <div
        className={cn(
          "p-4 border-b border-sidebar-border h-16 flex items-center transition-all duration-300",
          isCollapsed ? "justify-center" : "justify-start px-5",
        )}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <img
            src="/img/logonavbar.png"
            alt="Logo"
            className={cn(
              "object-contain transition-all duration-300",
              isCollapsed ? "h-6 w-6" : "h-14 w-auto",
            )}
          />
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-6 overflow-x-hidden overflow-y-auto hide-scrollbar">
        {menuSections.map((section, sectionIdx) => {
          const filteredItems = section.items.filter((item) =>
            item.roles.includes(user?.role || ""),
          );

          if (filteredItems.length === 0) return null;

          return (
            <div key={section.label} className="space-y-1">
              {!isCollapsed && (
                <h3 className="px-3 text-[10px] font-bold text-sidebar-foreground/30 mb-2 tracking-widest uppercase truncate animate-in fade-in duration-500">
                  {section.label}
                </h3>
              )}
              <div className={cn("space-y-1", isCollapsed && "px-1")}>
                {filteredItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    title={isCollapsed ? item.label : ""}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 group relative",
                      pathname === item.to
                        ? "bg-sidebar-primary/10 text-sidebar-primary shadow-sm"
                        : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                      isCollapsed && "justify-center px-0 h-10 w-full",
                    )}
                  >
                    <item.icon
                      size={18}
                      className={cn(
                        "transition-transform duration-200 group-hover:scale-110 shrink-0",
                        pathname === item.to
                          ? "text-sidebar-primary"
                          : "text-sidebar-foreground/40 group-hover:text-sidebar-foreground",
                      )}
                    />
                    {!isCollapsed && (
                      <span className="truncate animate-in slide-in-from-left-2 duration-300">
                        {item.label}
                      </span>
                    )}
                    {isCollapsed && pathname === item.to && (
                      <div className="absolute left-0 w-1 h-6 bg-sidebar-primary rounded-r-full" />
                    )}
                  </Link>
                ))}
              </div>
              {sectionIdx < menuSections.length - 1 && (
                <div className={cn("px-3", isCollapsed ? "py-2 px-4" : "pt-4")}>
                  <div
                    className={cn(
                      "bg-sidebar-border/50",
                      isCollapsed ? "h-[1px] opacity-20" : "h-[1px]",
                    )}
                  />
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
