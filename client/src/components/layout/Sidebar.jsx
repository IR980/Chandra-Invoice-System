import { NavLink } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import {
  FaHome,
  FaUsers,
  FaFileInvoice,
  FaHistory,
  FaMoneyCheckAlt,
  FaCog,
} from "react-icons/fa";

import { AuthContext } from "../../context/AuthContext";
import { useSidebar } from "../../context/SidebarContext";
import { getCompany } from "../../services/companyService";

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const { sidebarOpen } = useSidebar();

  const [company, setCompany] = useState(null);

  useEffect(() => {
    fetchCompany();
  }, []);

  const fetchCompany = async () => {
    try {
      const { data } = await getCompany();
      setCompany(data);
    } catch (error) {
      console.error(error);
    }
  };

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 px-5 py-3 rounded-xl transition-all duration-200
    ${
      isActive
        ? "bg-green-600 text-white shadow-md"
        : "text-gray-300 hover:bg-slate-700 hover:text-white"
    }`;

  return (
    <aside
      className={`
        fixed
        top-0
        left-0
        h-screen
        w-75
        bg-slate-900
        text-white
        shadow-xl
        z-50
        transition-transform
        duration-300
        flex
        flex-col
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      {/* Logo */}

      <div className="border-b border-slate-700 p-5">
        <div className="flex items-center gap-3">
          <img
            src={company?.logo || "https://via.placeholder.com/80?text=Logo"}
            alt="Company Logo"
            className="w-14 h-14 rounded-full object-cover border border-slate-600 shadow-lg"
          />

          <div>
            <h2 className="text-md font-bold text-green-400">
              {company?.companyName || "Chandra Enterprises"}
            </h2>

            <p className="text-xs text-gray-300">Invoice Management System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}

      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/" end className={navClass}>
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/customers" className={navClass}>
          <FaUsers />
          <span>Customers</span>
        </NavLink>

        <NavLink to="/invoices" className={navClass}>
          <FaFileInvoice />
          <span>Create Invoice</span>
        </NavLink>

        <NavLink to="/invoice-history" className={navClass}>
          <FaHistory />
          <span>Invoice History</span>
        </NavLink>

        <NavLink to="/payment-history" className={navClass}>
          <FaMoneyCheckAlt />
          <span>Payment History</span>
        </NavLink>

        {user?.role === "admin" && (
          <NavLink to="/company-settings" className={navClass}>
            <FaCog />
            <span>Company Settings</span>
          </NavLink>
        )}
      </nav>

      {/* Footer */}

      <div className="border-t border-slate-700 p-5">
        <p className="text-xs text-center text-gray-500">
          © {new Date().getFullYear()}
        </p>

        <p className="text-sm text-center text-green-400 font-semibold mt-1">
          Chandra Enterprises
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
