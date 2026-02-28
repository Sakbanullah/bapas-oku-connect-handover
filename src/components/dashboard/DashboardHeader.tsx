import { useAuth } from "@/lib/auth-context";
import { useNavigate, Link } from "react-router-dom";
import { LogOut, User, Menu, ChevronLeft, ChevronRight } from "lucide-react";

const roleName = {
  admin: "Administrator",
  operator: "Operator",
  petugas_surat: "Petugas Surat",
};

interface HeaderProps {
  isCollapsed: boolean;
  setIsCollapsed: (val: boolean) => void;
}

const DashboardHeader = ({ isCollapsed, setIsCollapsed }: HeaderProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/portal-auth-bapas");
  };

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <Menu size={20} /> : <ChevronLeft size={20} />}
        </button>
        <h2 className="font-bold text-foreground">Sistem Informasi Bapas</h2>
      </div>
      <div className="flex items-center gap-4">
        <Link
          to="/dashboard/profile"
          className="flex items-center gap-4 hover:opacity-80 transition-opacity"
        >
          <div className="text-right">
            <p className="text-sm font-semibold text-foreground">
              {user?.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {roleName[user?.role || "admin"]}
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-navy/10 flex items-center justify-center">
            <User size={18} className="text-navy" />
          </div>
        </Link>
        <button
          onClick={handleLogout}
          className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;
