import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    FiHome,
    FiLogOut,
    FiMenu,
    FiBarChart2,
    FiUsers,
    FiCalendar,
    FiSettings,
    FiPieChart,
    FiMessageSquare,
    FiFileText,
} from "react-icons/fi";

const Sidebar = () => {
    const [open, setOpen] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();

    const menuItems = [
        { name: "Home", icon: <FiHome />, path: "/" },
        { name: "Sales", icon: <FiBarChart2 />, path: "/sales" },
        { name: "Reports", icon: <FiFileText />, path: "/reports" },
        { name: "Users", icon: <FiUsers />, path: "/users" },
        { name: "Calendar", icon: <FiCalendar />, path: "/calendar" },
        { name: "Analytics", icon: <FiPieChart />, path: "/analytics" },
        { name: "Messages", icon: <FiMessageSquare />, path: "/messages" },
        { name: "Settings", icon: <FiSettings />, path: "/settings" },
    ];

    // Logout function
    const handleLogout = () => {
        localStorage.removeItem("token"); // remove JWT
        navigate("/login"); // redirect to login
    };

    return (
        <>
            {/* Mobile Header with Hamburger */}
            <div className="md:hidden flex items-center p-4 bg-gray-800 text-white">
                <button onClick={() => setOpen(!open)}>
                    <FiMenu size={24} />
                </button>
                <span className="ml-2 font-bold">MyApp</span>
            </div>

            {/* Sidebar */}
            <div
                className={`fixed top-0 left-0 h-full bg-gray-800 text-white transition-all duration-300 z-40
        ${open ? "w-48" : "w-12"} md:w-48`}
            >
                <div className="flex flex-col h-full">
                    {/* Sidebar Title */}
                    <div className="p-4 font-bold text-lg border-b border-gray-700">
                        {open && "MyApp Sidebar"}
                    </div>

                    {/* Menu Links */}
                    <div className="flex-1 mt-2">
                        {menuItems.map((item, idx) => (
                            <Link
                                key={idx}
                                to={item.path}
                                className={`flex items-center gap-3 p-3 rounded hover:bg-gray-700 transition 
                  ${location.pathname === item.path ? "bg-gray-700" : ""}`}
                            >
                                <span className="text-xl">{item.icon}</span>
                                {open && <span className="truncate">{item.name}</span>}
                            </Link>
                        ))}
                    </div>

                    {/* Logout */}
                    <div className="p-4 border-t border-gray-700">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 w-full p-2 hover:bg-gray-700 rounded"
                        >
                            <FiLogOut size={20} /> {open && "Logout"}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
