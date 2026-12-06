import { useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { canAccess, homeFor } from "@/lib/rbac";
import DashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "./DashboardHeader";

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { pathname } = useLocation();

  if (!isAuthenticated) return <Navigate to="/portal-auth-bapas" replace />;

  if (user && !canAccess(user.role, pathname)) {
    return <Navigate to={homeFor(user.role)} replace />;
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
