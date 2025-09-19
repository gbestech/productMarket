import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            {/* Navbar */}
            <header className="shadow-md bg-white sticky top-0 z-50">
                <Navbar />
            </header>
            <Sidebar />
            {/* Page Content */}
            <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-gray-800 text-gray-300 text-center py-4 mt-auto">
                <p className="text-sm">
                    © {new Date().getFullYear()} G-BESTECH. All rights reserved.
                </p>
            </footer>
        </div>
    );
};

export default MainLayout;
