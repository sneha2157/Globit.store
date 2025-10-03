import { FaSearch, FaBell, FaMoon, FaSun, FaBars } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function Topbar({ setIsSidebarOpen }) {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Add/remove dark mode class on <html>
  useEffect(() => {
    const el = document.documentElement;
    darkMode ? el.classList.add("dark") : el.classList.remove("dark");
  }, [darkMode]);

  // Close dropdown on outside click
  useEffect(() => {
    const handle = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  const handleLogout = () => {
    setMenuOpen(false);
    localStorage.removeItem("adminInfo");
    window.location.href = "/login";
  };

  return (
    <div className="flex justify-between items-center bg-white dark:bg-gray-900 shadow px-6 py-3 transition-colors">
      {/* Hamburger Menu for mobile */}
      <div className="md:hidden">
        <button onClick={() => setIsSidebarOpen(true)} className="text-gray-500 dark:text-gray-300">
          <FaBars size={24} />
        </button>
      </div>

      {/* Search */}
      <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-2 w-72">
        <FaSearch className="text-gray-500 dark:text-gray-300" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none ml-2 w-full text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400"
        />
      </div>

      {/* Center Logo */}
      <div className="flex-1 flex justify-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">GloBit Admin</h1>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4" ref={menuRef}>
        <FaBell className="text-gray-600 dark:text-gray-300 hover:text-indigo-500 cursor-pointer" size={18} />

        {/* Dark Mode */}
        <button
          onClick={() => setDarkMode((v) => !v)}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 transition"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <FaSun className="text-yellow-400" size={18} /> : <FaMoon className="text-gray-700" size={18} />}
        </button>

        {/* Profile dropdown */}
        <div className="relative">
          <img
            src="/logo-removebg-preview.png"
            alt="Profile"
            className="w-10 h-10 rounded-full border-2 border-indigo-500 cursor-pointer"
            onClick={() => setMenuOpen((o) => !o)}
          />

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden z-50">
              <button
                className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}