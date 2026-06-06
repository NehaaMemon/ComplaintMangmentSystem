import { useState } from "react";
import api from "../../api/axios";

export default function NotificationDropdown({
  notifications,
  fetchNotifications
}) {

  const [open, setOpen] = useState(false);

  const markAsRead = async (id) => {

    try {

      await api.post(
        `/notifications/${id}/read`
      );

      fetchNotifications();

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div className="relative">

      <button
        onClick={() => setOpen(!open)}
        className="text-2xl"
      >
        🔔
      </button>

      {open && (
        <div className="
          absolute
          right-0
          mt-2
          w-80
          bg-white
          shadow-lg
          rounded-lg
          border
          z-50
        ">

          {notifications.length > 0 ? (

            notifications.map((item) => (

              <div
                key={item.id}
                onClick={() => markAsRead(item.id)}
                className={`
                  p-3
                  border-b
                  cursor-pointer
                  hover:bg-gray-50
                  ${
                    !item.is_read
                      ? "bg-blue-50"
                      : ""
                  }
                `}
              >

                <p className="text-sm">
                  {item.message}
                </p>

              </div>

            ))

          ) : (

            <div className="p-4 text-center">
              No Notifications
            </div>

          )}

        </div>
      )}

    </div>
  );
}