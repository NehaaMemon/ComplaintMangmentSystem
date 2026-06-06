import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  Settings,
  LogOut,
  X,
} from "lucide-react";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user?.role?.name === "admin";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: <LayoutDashboard size={20} />,
    },

    {
      name: isAdmin ? "Manage Complaints" : "My Complaints",
      path: "/complaints",
      icon: <ClipboardList size={20} />,
    },

    ...(!isAdmin
      ? [
          {
            name: "Create Complaint",
            path: "/complaints/create",
            icon: <PlusCircle size={20} />,
          },
        ]
      : []),
  ];

  const adminItems = [
    {
      name: "Categories",
      path: "/categories",
      icon: <Settings size={20} />,
    },
  ];

  const NavLink = ({ item }) => (
    <Link
      to={item.path}
      onClick={() => window.innerWidth < 1024 && toggleSidebar()}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        location.pathname === item.path
          ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
          : "text-gray-400 hover:bg-gray-800 hover:text-white"
      }`}
    >
      {item.icon}
      <span className="font-medium">{item.name}</span>
    </Link>
  );

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-gray-950 text-white transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Logo */}
          <div className="flex items-center justify-between mb-10">
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Complaint CMS
            </h1>

            <button
              onClick={toggleSidebar}
              className="lg:hidden text-gray-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          {/* Menu */}
          <div className="flex-1 space-y-2">
            <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-4">
              Main Menu
            </p>

            {navItems.map((item) => (
              <NavLink key={item.path} item={item} />
            ))}

            {isAdmin && (
              <>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mt-8 mb-4">
                  Admin Panel
                </p>

                {adminItems.map((item) => (
                  <NavLink key={item.path} item={item} />
                ))}
              </>
            )}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 mt-auto text-red-400 transition rounded-lg hover:bg-red-500/10 hover:text-red-500"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}