import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex">
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      <div className="flex-1 flex flex-col">
        <Topbar setIsSidebarOpen={setIsSidebarOpen} />
        <main className="flex-1 bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors">
          <Outlet />
        </main>
      </div>
    </div>
  );
}