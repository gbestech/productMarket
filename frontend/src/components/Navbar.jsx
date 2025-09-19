import React, { useState } from "react";
import logo from "../assets/logo.jpg";
import { Link } from "react-router-dom";
import { FiLogIn, FiLogOut, FiUser } from "react-icons/fi";

const Navbar = ({ onSearch, isLoggedIn, onLogin, onLogout }) => {
    const [search, setSearch] = useState("");

    // Handle live search (no button needed)
    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearch(value);
        if (onSearch) onSearch(value);
    };

    return (
        <nav className="fixed top-0 left-0 w-full bg-white shadow-md px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center sm:justify-between gap-3 z-50">
            {/* Left: Logo */}
            <Link to="/" className="flex-shrink-0">
                <div className="flex items-center space-x-2">
                    <img src={logo} alt="logo" width={100} className="block" />
                </div>
            </Link>

            {/* Center: Search Input */}

            {/* Right: User Avatar + Auth Buttons */}
            <div className="flex items-center gap-4">
                {/* User Avatar */}
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <FiUser className="text-gray-600 text-xl" />
                </div>

                {/* Auth Buttons */}
                {isLoggedIn ? (
                    <button
                        onClick={onLogout}
                        className="flex items-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                        <FiLogOut /> Logout
                    </button>
                ) : (
                    <Link to={"/login"}>

                    
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
