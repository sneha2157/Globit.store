import { FaTachometerAlt, FaBoxOpen, FaUsers, FaShoppingCart, FaImages, FaTags, FaAddressBook, FaHome, FaTimes, FaPowerOff, FaStream } from 'react-icons/fa';
import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ isSidebarOpen, setIsSidebarOpen }) {
  const location = useLocation();
  const sidebarRef = useRef(null);

  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, path: "/" },
    { name: "Products", icon: <FaBoxOpen />, path: "/products" },
    { name: "Orders", icon: <FaShoppingCart />, path: "/orders" },
    { name: "Users", icon: <FaUsers />, path: "/users" },
    { name: "Hero Slider", icon: <FaImages />, path: "/hero-slider" },
    { name: "Categories", icon: <FaTags />, path: "/categories" },
    { name: "Contact Details", icon: <FaAddressBook />, path: "/contact" },
    { name: "Homepage", icon: <FaHome />, path: "/homepage-content" },
    { name: "Product Sections", icon: <FaStream />, path: "/product-sections" },
    { name: "Cancellations", icon: <FaTimes />, path: "/cancellations" }, // Using FaTimes for cancellation icon
  ];

  // Close sidebar on route change on mobile
  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }, [location, setIsSidebarOpen]);

  return (
    <>
      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      <div
        ref={sidebarRef}
        className={`bg-gradient-to-b from-indigo-600 to-purple-700 text-white shadow-lg flex flex-col transition-all duration-300 fixed md:sticky top-0 h-screen z-40 ${isSidebarOpen ? 'w-64' : 'w-0 md:w-16'}`}
      >
        {/* Header */}
        <div className="text-xl font-bold p-4 border-b border-white/20 flex items-center justify-between">
          <span className={`${!isSidebarOpen && 'hidden'}`}>Admin Panel</span>
          <button className="md:hidden text-white" onClick={() => setIsSidebarOpen(false)}>
            <FaTimes size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 flex flex-col gap-2 mt-4 px-2 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-300 hover:bg-white/20 ${location.pathname === item.path ? "bg-white/30" : ""}`}
            >
              {item.icon}
              {isSidebarOpen && <span>{item.name}</span>}
            </Link>
          ))}
        </nav>

        {/* Logout at bottom */}
        <div className="p-4 border-t border-white/20">
          <button
            onClick={() => {
              localStorage.removeItem("adminInfo");
              window.location.href = "/login";
            }}
            className={`flex items-center w-full py-2 rounded-lg hover:bg-white/20 transition ${isSidebarOpen ? 'justify-start px-4' : 'justify-center'}`}
          >
            <FaPowerOff size={20} />
            {isSidebarOpen && <span className="ml-3">Logout</span>}
          </button>
        </div>
      </div>
    </>
  );
}