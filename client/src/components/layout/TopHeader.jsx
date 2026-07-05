import { useContext, useEffect, useState } from "react";
import { FaBars, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import UserProfileDropdown from "./UserProfileDropdown";
import { AuthContext } from "../../context/AuthContext";
import { getCompany } from "../../services/companyService";
import { useSidebar } from "../../context/SidebarContext";
import NotificationDropdown from "./NotificationDropdown";

const TopHeader = () => {
  const navigate = useNavigate();

  const { user, logout } = useContext(AuthContext);

  const [company, setCompany] = useState(null);

  const { toggleSidebar } = useSidebar();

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

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const currentDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-slate-800 text-white shadow-md">
      <div className="flex justify-between items-center px-6 py-3 border-b border-slate-700">
        {/* Left */}

        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="text-3xl hover:text-green-400 transition cursor-pointer"
          >
            <FaBars />
          </button>

          <img
            src={company?.logo || "https://via.placeholder.com/80?text=Logo"}
            alt="Company Logo"
            className="w-14 h-14 rounded-full object-cover border border-slate-600 shadow-lg cursor-pointer"
          />

          <div>
            <h2 className="text-xl font-bold text-green-400">
              {company?.companyName || "Chandra Invoice System"}
            </h2>

            <p className="text-sm text-gray-300">{currentDate}</p>
          </div>
        </div>

        {/* Right */}

        <div className="flex items-center gap-6">
          <NotificationDropdown />
          <UserProfileDropdown />

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg flex items-center gap-2 transition cursor-pointer"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
