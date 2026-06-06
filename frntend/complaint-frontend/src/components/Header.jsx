import { useEffect, useState } from "react";
import { Menu, Bell } from "lucide-react";
import api from "../api/axios"
import echo from "../echo";

export default function Header({ toggleSidebar }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  // States
  const [isNotificationOpen, setNotificationOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Unread notifications count nikalne ke liye
  const unreadCount = notifications.filter((n) => !n.is_read).length;

  // Backend se notifications fetch karna
  useEffect(() => {
    fetchNotifications();

  const interval = setInterval(fetchNotifications, 30000);


  if (echo) {
if (echo) {

  console.log("Echo Connected");

  echo.channel("admin.notifications")
    .listen("MessageSent", (e) => {

      console.log("Admin Event Received", e);

    });
}
    echo.channel("admin.notifications")
      .listen("MessageSent", (e) => {

        console.log("Realtime Notification:", e);

        setNotifications(prev => [
          {
            id: e.id,
            message: e.message,
            is_read: false,
            created_at: new Date().toISOString(),
          },
          ...prev,
        ]);
      });
  }
else{
    window.Echo.channel(`user.${user.id}`)
.listen(".complaint.status.changed", (e) => {

  console.log("User Status Update:", e);

  setNotifications(prev => [
    {
      id: e.id,
      message: e.message,
      is_read: false,
      created_at: new Date().toISOString(),
    },
    ...prev,
  ]);

});
}
    // Optional: Har 30 second mein auto-refresh karne ke liye
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications");
      setNotifications(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Notifications fetch karne mein error:", error);
    }
  };

  // Jab kisi notification par click ho toh use read mark karna
  const handleNotificationClick = async (id) => {
    try {
      await api.post(`/notifications/${id}/read`); // Apne backend route ke mutabik badlein
      fetchNotifications(); // Refresh list
    } catch (error) {
      console.error("Read mark karne mein error:", error);
    }
  };

  return (
    // FIX: z-[999] lagaya taaki dropdown dashboard content ke upar dikhe
    <header className="sticky top-0 z-[999] flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 text-gray-600 transition rounded-lg lg:hidden hover:bg-gray-100"
        >
          <Menu size={24} />
        </button>
        <div>
          <h2 className="text-lg font-bold text-gray-800 leading-none">Dashboard</h2>
          <p className="text-xs text-gray-500 mt-1">Manage and track your tickets</p>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">

        {/* Notification Bell Icon Area */}
        <div className="relative">
          <button
            onClick={() => setNotificationOpen(!isNotificationOpen)}
            className="relative p-2 text-gray-400 hover:text-blue-600 transition rounded-full hover:bg-gray-50"
          >
            <Bell size={22} />

            {/* Red Beep/Dot (Sirf tabhi dikhega jab unreadCount 0 se zyada ho) */}
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
            )}
          </button>

          {/* Notification Dropdown Menu */}
          {isNotificationOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-[1000] max-h-96 overflow-hidden flex flex-col">
              <div className="px-4 py-2.5 font-bold text-sm border-b border-gray-50 text-gray-800 flex justify-between items-center">
                <span>Notifications</span>
                {unreadCount > 0 && (
                  <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">
                    {unreadCount} New
                  </span>
                )}
              </div>

              <div className="overflow-y-auto flex-1 max-h-64">
                {notifications.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-8">No notifications yet</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => handleNotificationClick(n.id)}
                      className={`px-4 py-3 text-xs border-b border-gray-50 text-gray-600 cursor-pointer hover:bg-gray-50 transition ${
                        !n.is_read ? "bg-blue-50/50 font-semibold text-blue-900" : ""
                      }`}
                    >
                      <p className="line-clamp-2">{n.message || "New update on your complaint"}</p>
                      <span className="text-[10px] text-gray-400 font-normal mt-1 block">
                        {n.created_at ? new Date(n.created_at).toLocaleDateString() : "Just now"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
          <div className="flex items-center justify-center w-10 h-10 font-bold text-white bg-indigo-600 rounded-full shadow-md shadow-indigo-200">
            {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
        </div>
      </div>
    </header>
  );
}
