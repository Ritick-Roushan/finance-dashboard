import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Header = () => {
  const { darkMode, setDarkMode } = useContext(AppContext);

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5 flex items-center justify-between sticky top-0 z-50 shadow-sm">
      
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-600 rounded-xl flex items-center justify-center">
          <span className="text-white font-bold text-lg sm:text-xl">₹</span>
        </div>

        <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 dark:text-white tracking-tight">
          Finance Dashboard
        </h1>
      </div>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 lg:px-5 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-2xl text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 transition-all active:scale-95"
      >
        {darkMode ? (
          <>
            <span className="text-base sm:text-lg">☀️</span>
            <span className="hidden sm:inline">Light Mode</span>
          </>
        ) : (
          <>
            <span className="text-base sm:text-lg">🌙</span>
            <span className="hidden sm:inline">Dark Mode</span>
          </>
        )}
      </button>
    </header>
  );
};

export default Header;