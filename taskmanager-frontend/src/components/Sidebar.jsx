import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  PanelsTopLeft,
  ChevronDown,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../services/api";

function Sidebar() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCmsOpen, setIsCmsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    async function checkAdmin() {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const user = await getCurrentUser(token);
        setIsAdmin(user.roles.includes("Admin"));
      } catch (error) {
        console.error("Failed to check Admin role:", error);
      }
    }

    checkAdmin();
  }, []);

  useEffect(() => {
    if (location.pathname === "/admin/landing-page") {
      setIsCmsOpen(true);
    }
  }, [location.pathname]);

  const cmsLinks = [
    { name: "Hero", hash: "#hero" },
    { name: "Features", hash: "#features" },
    { name: "How It Works", hash: "#how-it-works" },
    { name: "Dashboard Preview", hash: "#dashboard-preview" },
    { name: "Action (CTA)", hash: "#cta" },
  ];

  return (
    <aside className="h-full w-16 shrink-0 rounded-r-xl bg-white p-2 shadow-sm sm:w-56 sm:p-4">
      <h2 className="mb-5 hidden text-lg font-bold text-gray-800 sm:block">
        Menu
      </h2>

      <NavLink
        to={isAdmin ? "/admin" : "/dashboard"}
        title="Dashboard"
        className={({ isActive }) =>
          `mt-2 flex items-center justify-center gap-3 rounded-lg px-2 py-3 font-medium transition sm:justify-start sm:px-4 ${
            isActive
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
          }`
        }
      >
        <LayoutDashboard size={20} />
        <span className="hidden sm:inline">Dashboard</span>
      </NavLink>

      {isAdmin && (
        <div className="mt-2">
          <button
            type="button"
           onClick={() => setIsCmsOpen(!isCmsOpen)}
            title="Landing Page CMS"
            aria-expanded={isCmsOpen}
            className={`flex w-full items-center justify-center gap-3 rounded-lg px-2 py-3 font-medium transition sm:justify-start sm:px-4 ${
              location.pathname === "/admin/landing-page"
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <PanelsTopLeft size={20} />
            <span className="hidden sm:inline">CMS</span>
            <ChevronDown
              size={16}
              className={`hidden transition-transform sm:block ${
                isCmsOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isCmsOpen && (
            <div className="mt-2 space-y-1 border-l-2 border-blue-100 pl-2 sm:ml-4 sm:pl-3">
              {cmsLinks.map((link) => (
                <NavLink
                  key={link.hash}
                  to={`/admin/landing-page${link.hash}`}
                  className="block rounded-lg px-3 py-2 text-sm text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
