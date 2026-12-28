import { NavLink } from "react-router-dom";
import { LayoutDashboard } from "lucide-react";

function Sidebar() {
  return (
    <aside className="h-full w-16 shrink-0 rounded-r-xl bg-white p-2 shadow-sm sm:w-56 sm:p-4">
      <h2 className="mb-5 hidden text-lg font-bold text-gray-800 sm:block">
        Menu
      </h2>

      <NavLink
        to="/dashboard"
        title="Dashboard"
        className={({ isActive }) =>
          `flex items-center justify-center gap-3 rounded-lg px-2 py-3 font-medium transition sm:justify-start sm:px-4 ${
            isActive
              ? "bg-blue-600 text-white"
              : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
          }`
        }
      >
        <LayoutDashboard size={20} />
        <span className="hidden sm:inline">Dashboard</span>
      </NavLink>
    </aside>
  );
}

export default Sidebar;