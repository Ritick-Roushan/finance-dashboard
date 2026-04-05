import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const RoleSwitcher = () => {
  const { role, setRole } = useContext(AppContext);

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
        Role:
      </span>
      
      <div className="relative">
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 px-5 py-2.5 pr-10 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer transition-all hover:border-gray-400 dark:hover:border-gray-500"
        >
          <option value="viewer">👁️ Viewer</option>
          <option value="admin">⚡ Admin</option>
        </select>

        {/* Custom dropdown arrow */}
        <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
          ▼
        </div>
      </div>

      {/* Current Role Indicator */}
      <div className={`px-4 py-1.5 text-xs font-semibold rounded-2xl transition-colors ${
        role === "admin" 
          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400" 
          : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
      }`}>
        {role === "admin" ? "Admin Mode" : "View Only"}
      </div>
    </div>
  );
};

export default RoleSwitcher;