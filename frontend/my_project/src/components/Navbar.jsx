import { useEffect, useState } from "react";
import { FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

function Navbar({ title = "Dashboard" }) {
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // =========================================
  // Today's Date
  // =========================================

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // =========================================
  // Get Due Date Message
  // =========================================

  const getDueText = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);

    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    const difference = Math.ceil(
      (due - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) {
      return {
        text: "⚠️ Overdue",
        className: "text-red-600",
      };
    }

    if (difference === 0) {
      return {
        text: "🔴 Due Today",
        className: "text-red-600",
      };
    }

    if (difference === 1) {
      return {
        text: "🟠 Due Tomorrow",
        className: "text-orange-600",
      };
    }

    return {
      text: `🟡 Due in ${difference} days`,
      className: "text-yellow-600",
    };
  };

  // =========================================
  // Fetch Upcoming Bills
  // =========================================

  const fetchNotifications = async () => {
    try {
      const response = await api.get("/bill/upcoming");

      const bills = response.data || [];

      const notificationData = bills.map((bill) => ({
        id: bill.id,
        title: bill.title,
        amount: bill.amount,
        due_date: bill.due_date,
        status: bill.status,
      }));

      setNotifications(notificationData);
    } catch (error) {
      console.error(
        "Error fetching notifications:",
        error
      );
    }
  };

  // =========================================
  // Load Notifications
  // =========================================

  useEffect(() => {
    fetchNotifications();
  }, []);

  // =========================================
  // Logout
  // =========================================

  const logout = () => {
    if (window.confirm("Logout?")) {
      localStorage.removeItem("token");

      navigate("/login", {
        replace: true,
      });
    }
  };

  return (
    <header className="bg-white shadow-md px-8 py-5 flex justify-between items-center">

      {/* =====================================
          Page Title
      ===================================== */}

      <div>
        <h1 className="text-3xl font-bold">
          {title}
        </h1>

        <p className="text-gray-500">
          {today}
        </p>
      </div>

      {/* =====================================
          Right Side
      ===================================== */}

      <div className="flex items-center gap-5 relative">

        {/* ===================================
            Notification Button
        =================================== */}

        <div className="relative">

          <button
            onClick={() =>
              setShowNotifications(
                !showNotifications
              )
            }
            className="relative focus:outline-none"
          >

            <FaBell
              className={`text-2xl cursor-pointer transition ${
                notifications.length > 0
                  ? "text-yellow-500"
                  : "text-gray-600"
              }`}
            />

            {/* Notification Count */}

            {notifications.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {notifications.length}
              </span>
            )}

          </button>

          {/* =================================
              Notification Dropdown
          ================================= */}

          {showNotifications && (
            <div className="absolute right-0 top-10 w-80 bg-white rounded-xl shadow-xl border z-50">

              {/* Header */}

              <div className="p-4 border-b">

                <h2 className="font-bold text-lg">
                  Notifications
                </h2>

                <p className="text-sm text-gray-500">
                  Upcoming bills
                </p>

              </div>

              {/* =================================
                  Notification List
              ================================= */}

              <div className="max-h-80 overflow-y-auto">

                {notifications.length === 0 ? (

                  <div className="p-6 text-center text-gray-500">

                    <FaBell className="mx-auto text-3xl mb-3 text-gray-300" />

                    <p>
                      No upcoming bills 🎉
                    </p>

                  </div>

                ) : (

                  notifications.map((notification) => {

                    const dueInfo = getDueText(
                      notification.due_date
                    );

                    return (
                      <div
                        key={notification.id}
                        className="p-4 border-b hover:bg-gray-50"
                      >

                        <div className="flex justify-between gap-3">

                          {/* Bill Details */}

                          <div>

                            <p className="font-semibold text-gray-800">
                              {notification.title}
                            </p>

                            <p className="text-sm text-gray-500">
                              Due:{" "}
                              {notification.due_date}
                            </p>

                            <p
                              className={`text-sm font-semibold mt-1 ${dueInfo.className}`}
                            >
                              {dueInfo.text}
                            </p>

                          </div>

                          {/* Amount */}

                          <p className="font-bold text-red-600 whitespace-nowrap">
                            ₹{" "}
                            {Number(
                              notification.amount
                            ).toLocaleString("en-IN")}
                          </p>

                        </div>

                      </div>
                    );
                  })

                )}

              </div>

              {/* =================================
                  View All Bills
              ================================= */}

              {notifications.length > 0 && (
                <button
                  onClick={() => {
                    setShowNotifications(false);

                    navigate("/bill");
                  }}
                  className="w-full p-3 text-blue-600 font-semibold hover:bg-blue-50 rounded-b-xl"
                >
                  View All Bills
                </button>
              )}

            </div>
          )}

        </div>

        {/* =====================================
            Logout Button
        ===================================== */}

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg text-white"
        >
          Logout
        </button>

      </div>

    </header>
  );
}

export default Navbar;