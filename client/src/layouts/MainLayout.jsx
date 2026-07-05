import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import TopHeader from "../components/layout/TopHeader";

import { useSidebar } from "../context/SidebarContext";

const MainLayout = () => {
  const { sidebarOpen } = useSidebar();

  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar />

      <div
        className={`transition-all duration-300 ${
          sidebarOpen ? "ml-72" : "ml-0"
        }`}
      >
        <TopHeader />

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
