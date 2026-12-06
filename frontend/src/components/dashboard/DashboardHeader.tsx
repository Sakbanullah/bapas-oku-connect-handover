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
    <header className="h-20 bg-card border-b border-border flex items-center justify-between px-6 shrink-0 shadow-sm relative z-10">
      <div className="flex items-center gap-5">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-xl hover:bg-muted text-muted-foreground transition-all hover:scale-105"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <Menu size={22} /> : <ChevronLeft size={22} />}
        </button>
        
        <div className="flex items-center gap-4">
          <img 
            src="/img/logonavbar.png" 
            alt="Logo Bapas" 
            className="h-12 w-auto object-contain hidden xs:block" 
          />
          <div className="h-10 w-[1px] bg-border hidden sm:block mx-1" />
          <div className="hidden lg:block">
            <h2 className="font-extrabold text-navy leading-tight">SISTEM INFORMASI</h2>
            <p className="text-[10px] font-bold text-muted-foreground tracking-[0.2em] uppercase">Bapas Kelas II OKU Induk</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <Link
          to="/dashboard/profile"
          className="flex items-center gap-3.5 group"
        >
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-foreground group-hover:text-navy transition-colors">
              {user?.name || "User Bapas"}
            </p>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              {roleName[user?.role || "admin"]}
            </p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-navy/5 flex items-center justify-center border border-navy/10 group-hover:bg-navy group-hover:text-white transition-all shadow-sm">
            <User size={20} className="transition-colors" />
          </div>
        </Link>
        
        <div className="h-8 w-[1px] bg-border mx-1" />
        
        <button
          onClick={handleLogout}
          className="p-2.5 rounded-xl hover:bg-destructive/10 text-destructive transition-all hover:scale-105"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default DashboardHeader;
