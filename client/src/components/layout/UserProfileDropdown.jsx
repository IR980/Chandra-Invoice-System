import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUserCircle,
  FaUser,
  FaKey,
  FaCog,
  FaSignOutAlt,
  FaChevronDown,
} from "react-icons/fa";

import { AuthContext } from "../../context/AuthContext";

const UserProfileDropdown = () => {
  const navigate = useNavigate();

  const { user, logout } = useContext(AuthContext);

  const [showMenu, setShowMenu] = useState(false);

  const profileRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div ref={profileRef} className="relative">
      {/* User Button */}

      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex items-center gap-3 hover:bg-slate-700 px-3 py-2 rounded-xl transition"
      >
        <FaUserCircle size={34} className="text-green-400" />

        <div className="text-left">
          <h4 className="font-semibold text-white">{user?.name}</h4>

          <p className="text-xs text-gray-400">{user?.role}</p>
        </div>

        <FaChevronDown
          className={`transition ${showMenu ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}

      {showMenu && (
        <div className="absolute right-0 mt-3 w-64 bg-black rounded-2xl shadow-2xl border overflow-hidden z-50">
          {/* Header */}

          <div className="bg-green-600 text-white p-5 text-center">
            <FaUserCircle size={60} className="mx-auto mb-2" />

            <h3 className="font-bold text-lg">{user?.name}</h3>

            <p className="text-sm opacity-90">{user?.email}</p>

            <span className="inline-block mt-2 bg-white text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
              {user?.role}
            </span>
          </div>

          {/* Menu */}

          <div className="py-2">
            <button
              onClick={() => navigate("/profile")}
              className="w-full flex items-center gap-3 px-5 py-3 hover:bg-gray-700"
            >
              <FaUser />
              My Profile
            </button>

            <button
              onClick={() => navigate("/change-password")}
              className="w-full flex items-center gap-3 px-5 py-3 hover:bg-gray-700"
            >
              <FaKey />
              Change Password
            </button>

            <button
              onClick={() => navigate("/company-settings")}
              className="w-full flex items-center gap-3 px-5 py-3 hover:bg-gray-700"
            >
              <FaCog />
              Settings
            </button>
          </div>

          <div className="border-t">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-5 py-3 text-red-600 hover:bg-gray-700"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfileDropdown;
