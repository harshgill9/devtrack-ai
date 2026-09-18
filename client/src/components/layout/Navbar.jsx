import { Bell, Search, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import { getJobs } from "../../services/jobService";

import {
  getNotifications,
  getUnreadNotificationCount,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "../../services/notificationService";

export default function Navbar({ user, onUserUpdated }) {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const notificationRef = useRef(null);
  const profileMenuRef = useRef(null);

  // ---------------------------------------
  // SEARCH
  // ---------------------------------------

  const handleSearch = async (e) => {
    if (e.key !== "Enter" || !search.trim()) return;

    try {
      const jobs = await getJobs();

      const query = search.trim().toLowerCase();

      const matchedJob = jobs.find(
        (job) =>
          job?.company?.toLowerCase().includes(query) ||
          job?.position?.toLowerCase().includes(query) ||
          job?.location?.toLowerCase().includes(query)
      );

      if (matchedJob) {
        navigate(`/jobs/${matchedJob.id}`);
        setSearch("");
      } else {
        navigate(
          `/jobs?search=${encodeURIComponent(search.trim())}`
        );
      }
    } catch (error) {
      console.error("Search Error:", error);

      navigate(
        `/jobs?search=${encodeURIComponent(search.trim())}`
      );
    }
  };

  // ---------------------------------------
  // LOAD NOTIFICATIONS
  // ---------------------------------------

  const loadNotifications = async () => {
    try {
      const data = await getNotifications();

      setNotifications(data);

      const countData = await getUnreadNotificationCount();

      setUnreadCount(countData?.unread_count || 0);
    } catch (error) {
      console.error("Failed to load notifications:", error);
    }
  };

  // ---------------------------------------
  // INITIAL LOAD
  // ---------------------------------------

  useEffect(() => {
    if (!localStorage.getItem("access")) return;

    loadNotifications();

    const interval = setInterval(() => {
      loadNotifications();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // ---------------------------------------
  // CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
  // ---------------------------------------

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }

      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // ---------------------------------------
  // NOTIFICATION CLICK
  // ---------------------------------------

  const handleNotificationClick = async (notification) => {
    if (!notification?.is_read) {
      await handleMarkAsRead(notification.id);
    }

    if (
      notification?.notification_type === "job_added" &&
      notification?.job_id
    ) {
      setShowNotifications(false);

      navigate(`/jobs/${notification.job_id}`);
    }
  };

  // ---------------------------------------
  // MARK NOTIFICATION AS READ
  // ---------------------------------------

  const handleMarkAsRead = async (id) => {
    try {
      await markNotificationAsRead(id);

      setNotifications((current) =>
        current.filter(
          (notification) => notification.id !== id
        )
      );

      setUnreadCount((count) => Math.max(0, count - 1));
    } catch (error) {
      console.error(
        "Failed to mark notification as read:",
        error
      );
    }
  };

  // ---------------------------------------
  // MARK ALL AS READ
  // ---------------------------------------

  const handleMarkAllAsRead = async () => {
    try {
      await markAllNotificationsAsRead();

      setNotifications([]);
      setUnreadCount(0);
    } catch (error) {
      console.error(
        "Failed to mark all notifications as read:",
        error
      );
    }
  };

  // ---------------------------------------
  // LOGOUT
  // ---------------------------------------

  const handleLogout = () => {
    const confirmed = window.confirm(
      "Are you sure you want to logout?"
    );
  
    if (!confirmed) {
      return;
    }
  
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
  
    setShowProfileMenu(false);
    setShowNotifications(false);
  
    if (onUserUpdated) {
      onUserUpdated(null);
    }
  
    navigate("/");
  };

  // ---------------------------------------
  // FORMAT DATE
  // ---------------------------------------

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString();
  };

  // ---------------------------------------
  // PROFILE DISPLAY NAME
  // ---------------------------------------

  const displayName =
    user?.first_name ||
    user?.username ||
    "User";

  const profileInitial =
    user?.first_name?.[0] ||
    user?.username?.[0] ||
    "U";

  // ---------------------------------------
  // UI
  // ---------------------------------------

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      
      {/* LEFT */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-sm text-gray-500">
          Welcome 👋
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        {/* SEARCH */}
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search Jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
            className="pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* --------------------------------------- */}
        {/* NOTIFICATIONS */}
        {/* --------------------------------------- */}

        <div
          className="relative"
          ref={notificationRef}
        >
          <button
            type="button"
            onClick={() => {
              setShowNotifications(
                (current) => !current
              );

              setShowProfileMenu(false);

              if (!showNotifications) {
                loadNotifications();
              }
            }}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition"
            title="Notifications"
          >
            <Bell size={22} />

            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {unreadCount > 99
                  ? "99+"
                  : unreadCount}
              </span>
            )}
          </button>

          {/* NOTIFICATION DROPDOWN */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-96 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">

              {/* HEADER */}
              <div className="px-4 py-3 border-b flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">
                    Notifications
                  </h3>

                  <p className="text-xs text-gray-500">
                    {unreadCount > 0
                      ? `${unreadCount} unread notification${
                          unreadCount > 1
                            ? "s"
                            : ""
                        }`
                      : "You're all caught up"}
                  </p>
                </div>

                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllAsRead}
                    className="text-sm text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    <Check size={15} />
                    Mark all read
                  </button>
                )}
              </div>

              {/* NOTIFICATIONS */}
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="py-10 px-4 text-center text-gray-500">
                    <Bell
                      size={32}
                      className="mx-auto mb-3 text-gray-300"
                    />

                    <p className="font-medium">
                      No notifications
                    </p>

                    <p className="text-sm mt-1">
                      You're all caught up.
                    </p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      onClick={() =>
                        handleNotificationClick(
                          notification
                        )
                      }
                      className={`px-4 py-4 border-b last:border-b-0 hover:bg-gray-50 transition cursor-pointer ${
                        !notification.is_read
                          ? "bg-blue-50"
                          : "bg-white"
                      }`}
                    >
                      <div className="flex items-start gap-3">

                        {/* DOT */}
                        <div className="pt-1">
                          <span
                            className={`block w-2.5 h-2.5 rounded-full ${
                              notification.is_read
                                ? "bg-gray-300"
                                : "bg-blue-600"
                            }`}
                          />
                        </div>

                        {/* CONTENT */}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-800">
                            {notification.title}
                          </p>

                          <p className="text-sm text-gray-600 mt-1">
                            {notification.message}
                          </p>

                          <p className="text-xs text-gray-400 mt-2">
                            {formatDate(
                              notification.created_at
                            )}
                          </p>
                        </div>

                        {/* READ BUTTON */}
                        {!notification.is_read && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();

                              handleMarkAsRead(
                                notification.id
                              );
                            }}
                            className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-lg"
                            title="Mark as read"
                          >
                            <Check size={17} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* FOOTER */}
              <div className="px-4 py-3 border-t bg-gray-50">
                <button
                  type="button"
                  onClick={() =>
                    setShowNotifications(false)
                  }
                  className="w-full text-sm text-gray-600 hover:text-gray-900"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

        {/* --------------------------------------- */}
        {/* PROFILE */}
        {/* --------------------------------------- */}

        <div
          className="relative"
          ref={profileMenuRef}
          onMouseEnter={() => setShowProfileMenu(true)}
          onMouseLeave={() => setShowProfileMenu(false)}
        >
          {/* PROFILE BUTTON */}
          <button
            type="button"
            onMouseEnter={() => {
              setShowProfileMenu(true);
              setShowNotifications(false);
            }}
            className="w-10 h-10 rounded-full overflow-hidden bg-blue-600 text-white flex items-center justify-center font-bold hover:ring-2 hover:ring-blue-400 transition cursor-pointer"
            title="Profile Menu"
          >
            {user?.profile_picture ? (
              <img
                src={user.profile_picture}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span>
                {profileInitial.toUpperCase()}
              </span>
            )}
          </button>

          {/* --------------------------------------- */}
          {/* PROFILE DROPDOWN */}
          {/* --------------------------------------- */}

          {showProfileMenu && (
            <div className="absolute right-0 top-full pt-3 w-64 z-50">
              <div className="bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden">
                {/* USER INFO */}
                <div className="px-4 py-4 border-b">
                  <div className="flex items-center gap-3">

                  {/* SMALL PROFILE IMAGE */}
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-blue-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                    {user?.profile_picture ? (
                      <img
                        src={user.profile_picture}
                        alt={displayName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>
                        {profileInitial.toUpperCase()}
                      </span>
                    )}
                  </div>

                  {/* NAME + EMAIL */}
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-800 truncate">
                      {displayName}
                    </p>

                    <p className="text-sm text-gray-500 truncate mt-1">
                      {user?.email || ""}
                    </p>
                  </div>
                </div>
              </div>

              {/* MY PROFILE */}
              <button
                type="button"
                onClick={() => {
                  setShowProfileMenu(false);
                  navigate("/profile");
                }}
                className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 transition cursor-pointer"
              >
                👤 My Profile
              </button>

              {/* SETTINGS */}
              <button
                type="button"
                onClick={() => {
                  setShowProfileMenu(false);
                  navigate("/settings");
                }}
                className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 transition cursor-pointer"
              >
                ⚙️ Settings
              </button>

              {/* LOGOUT */}
              <div className="border-t">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition cursor-pointer"
                >
                  🚪 Logout
                </button>
              </div>

            </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}