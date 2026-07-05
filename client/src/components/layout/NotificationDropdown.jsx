import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

import {
  FaBell,
  FaEnvelope,
  FaFileInvoice,
  FaMoneyBillWave,
  FaUserPlus,
} from "react-icons/fa";

import { useNotification } from "../../context/NotificationContext";

import { markAsRead, markAllAsRead } from "../../services/notificationService";

const NotificationDropdown = () => {
  const notificationRef = useRef(null);

  const [showNotifications, setShowNotifications] = useState(false);

  const { notifications, unreadCount, loadNotifications } = useNotification();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Mark one notification as read
  const handleNotificationClick = async (notification) => {
    try {
      if (!notification.isRead) {
        await markAsRead(notification._id);

        await loadNotifications();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Mark all notifications as read
  const handleMarkAllRead = async () => {
    try {
      await markAllAsRead();

      toast.success("All notifications marked as read");

      await loadNotifications();
    } catch (error) {
      console.error(error);

      toast.error("Failed to update notifications");
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "invoice":
        return <FaFileInvoice className="text-blue-600 text-lg" />;

      case "payment":
        return <FaMoneyBillWave className="text-green-600 text-lg" />;

      case "email":
        return <FaEnvelope className="text-purple-600 text-lg" />;

      case "customer":
        return <FaUserPlus className="text-orange-600 text-lg" />;

      default:
        return <FaBell className="text-gray-600 text-lg" />;
    }
  };

  return (
    <div ref={notificationRef} className="relative">
      {/* Notification Button */}

      <button
        onClick={() => setShowNotifications(!showNotifications)}
        className="relative p-2 rounded-full hover:bg-slate-700 transition cursor-pointer"
      >
        <FaBell size={20} />

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center cursor-pointer">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}

      {showNotifications && (
        <div className="absolute right-0 mt-3 w-[430px] bg-white rounded-2xl shadow-2xl border z-50 overflow-hidden">
          {/* Header */}

          <div className="bg-green-600 text-white px-5 py-4 flex justify-between items-center">
            <h3 className="font-bold text-lg">Notifications</h3>

            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                className="bg-white text-green-700 px-3 py-1 rounded-lg text-sm hover:bg-gray-100"
              >
                ✓ Mark All
              </button>
            )}
          </div>

          {/* List */}

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No notifications found
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item._id}
                  onClick={() => handleNotificationClick(item)}
                  className={`flex gap-4 p-4 border-b cursor-pointer transition
                  ${
                    item.isRead
                      ? "bg-white hover:bg-gray-100"
                      : "bg-green-50 hover:bg-green-100"
                  }`}
                >
                  {/* Icon */}

                  <div className="mt-1">{getIcon(item.type)}</div>

                  {/* Content */}

                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className="font-semibold text-gray-800">
                        {item.title}
                      </h4>

                      {!item.isRead && (
                        <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                          NEW
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-gray-600 mt-1">{item.message}</p>

                    <p className="text-xs text-gray-400 mt-2">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}

          <div className="text-center p-3 border-t bg-gray-50">
            <button className="text-green-600 hover:underline font-medium">
              View All Notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
