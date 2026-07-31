import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useSidebar } from "../context/SidebarContext.jsx";
import {
  ChartIcon,
  ChevronRightIcon,
  DashboardIcon,
  DetailsIcon,
  LogoMark,
  LogoutIcon,
  PlanIcon,
  SettingsIcon,
} from "./AppIcons.jsx";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: DashboardIcon },
  { to: "/meal-plan", label: "Workout and Meals", icon: PlanIcon },
  { to: "/my-details", label: "My Details", icon: DetailsIcon },
  { to: "/stats", label: "Stats", icon: ChartIcon },
  { to: "/settings", label: "Settings", icon: SettingsIcon },
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { collapsed, mobileOpen, closeMobileSidebar } = useSidebar();
  const navigate = useNavigate();

  const handleLogout = () => {
    closeMobileSidebar();
    logout();
    navigate("/");
  };

  const handleOpenProfile = () => {
    closeMobileSidebar();
    navigate("/profile");
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-zinc-800 bg-[#09090b]/90 backdrop-blur-md text-white shadow-[0_24px_80px_rgba(0,0,0,0.5)] transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 border-b border-zinc-900 px-5 py-6">
          <LogoMark className="h-10 w-10 shrink-0" />
          {!collapsed ? (
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold tracking-[0.15em] text-white">
                FORGE AI
              </h1>
              <p className="truncate text-xs text-zinc-400">
                AI Fitness Coach
              </p>
            </div>
          ) : null}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMobileSidebar}
              title={collapsed ? item.label : null}
              className={({ isActive }) =>
                `sidebar-link ${collapsed ? "justify-center px-0" : ""} ${
                  isActive ? "sidebar-link-active" : "sidebar-link-idle"
                }`
              }
            >
              <span className="sidebar-link-icon">
                <item.icon />
              </span>
              {!collapsed ? <span className="truncate">{item.label}</span> : null}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-3 border-t border-zinc-900 px-4 py-4">
          {!collapsed ? (
            <button
              type="button"
              onClick={handleOpenProfile}
              className="w-full rounded-2xl bg-zinc-900/50 border border-zinc-850 hover:border-zinc-800 px-4 py-3.5 text-left transition duration-200 hover:bg-zinc-900"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                Account
              </p>
              <div className="mt-2.5 flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-zinc-850 text-xs font-semibold text-white">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    user?.name?.slice(0, 2)?.toUpperCase() || "FU"
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-white">
                    {user?.name || "Forge User"}
                  </p>
                  <p className="truncate text-[10px] text-zinc-400">
                    {user?.email || "Signed in"}
                  </p>
                </div>
                <ChevronRightIcon className="h-3.5 w-3.5 text-zinc-500" />
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleOpenProfile}
              title="Profile"
              className="sidebar-link sidebar-link-idle w-full justify-center px-0"
            >
              <span className="sidebar-link-icon overflow-hidden rounded-xl border border-zinc-800">
                {user?.avatar ? (
                  <img src={user.avatar} alt="Profile" className="h-full w-full object-cover" />
                ) : (
                  <DetailsIcon className="w-4 h-4" />
                )}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleLogout}
            title={collapsed ? "Log out" : null}
            className={`sidebar-link sidebar-link-idle w-full ${
              collapsed ? "justify-center px-0" : ""
            }`}
          >
            <span className="sidebar-link-icon border border-zinc-900 rounded-xl">
              <LogoutIcon className="w-4 h-4" />
            </span>
            {!collapsed ? <span className="text-xs font-medium">Log Out</span> : null}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
