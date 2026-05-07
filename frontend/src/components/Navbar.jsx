import {
  Bell,
  Search,
  User
} from "lucide-react";

import {
  useState
} from "react";

import { useAuth } from "../context/AuthContext";


const Navbar = () => {

  const { user, logout } =
    useAuth();

  const [showNotifications,
    setShowNotifications] =
      useState(false);


  // SAMPLE NOTIFICATIONS
  const notifications = [

    "New task assigned",

    "Project updated",

    "Deadline approaching"

  ];


  return (

    <div className="bg-[#0f172a] shadow px-8 py-4 flex justify-between items-center border-b border-gray-800">

      {/* SEARCH */}
      <div className="flex items-center bg-[#1e293b] px-4 py-3 rounded-2xl w-96">

        <Search
          size={18}
          className="text-gray-400"
        />

        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none ml-3 w-full text-white placeholder-gray-400"
        />

      </div>


      {/* RIGHT SECTION */}
      <div className="flex items-center gap-8 relative">

        {/* NOTIFICATIONS */}
        <div className="relative">

          <button
            onClick={() =>
              setShowNotifications(
                !showNotifications
              )
            }
            className="relative"
          >

            <Bell
              size={24}
              className="text-white cursor-pointer"
            />

            {/* COUNT */}
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">

              {notifications.length}

            </span>

          </button>


          {/* DROPDOWN */}
          {showNotifications && (

            <div className="absolute right-0 mt-4 w-72 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden">

              <div className="p-4 border-b">

                <h2 className="font-bold text-lg">

                  Notifications

                </h2>

              </div>


              {notifications.map(
                (note, index) => (

                  <div
                    key={index}
                    className="p-4 border-b hover:bg-gray-100 cursor-pointer"
                  >

                    {note}

                  </div>

                )
              )}

            </div>

          )}

        </div>


        {/* USER PROFILE */}
        <div className="flex items-center gap-4">

          <div className="bg-gray-700 p-3 rounded-full">

            <User
              size={22}
              className="text-white"
            />

          </div>


          <div>

            <p className="font-semibold text-white text-lg">

              {user?.name}

            </p>

            <p className="text-sm text-gray-300 uppercase">

              {user?.role}

            </p>

          </div>

        </div>


        {/* LOGOUT */}
        <button
          onClick={() => {

            logout();

            window.location.href = "/";

          }}
          className="bg-red-500 hover:bg-red-600 transition text-white px-6 py-3 rounded-2xl font-semibold"
        >

          Logout

        </button>

      </div>

    </div>
  );
};

export default Navbar;