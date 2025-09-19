import React, { useState } from "react";

const Settings = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [profile, setProfile] = useState({ username: "", email: "" });
    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });
    const [message, setMessage] = useState("");

    const handleProfileChange = (e) =>
        setProfile({ ...profile, [e.target.name]: e.target.value });

    const handlePasswordChange = (e) =>
        setPasswords({ ...passwords, [e.target.name]: e.target.value });

    const saveProfile = (e) => {
        e.preventDefault();
        setMessage("✅ Profile saved locally!");
    };

    const changePassword = (e) => {
        e.preventDefault();
        if (passwords.newPassword !== passwords.confirmPassword) {
            setMessage("❌ New passwords do not match.");
            return;
        }
        setMessage("✅ Password changed locally!");
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar for medium+ screens */}
            <div className="hidden sm:block w-64 bg-gray-800 text-white p-4">
                <h2 className="text-xl font-bold mb-4">Sidebar</h2>
                <ul>
                    <li className="mb-2 hover:text-indigo-400 cursor-pointer">Dashboard</li>
                    <li className="mb-2 hover:text-indigo-400 cursor-pointer">Products</li>
                    <li className="mb-2 hover:text-indigo-400 cursor-pointer">Sales</li>
                    <li className="mb-2 hover:text-indigo-400 cursor-pointer">Settings</li>
                </ul>
            </div>

            {/* Mobile sidebar toggle button */}
            <div className="sm:hidden fixed top-4 left-4 z-20">
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="bg-gray-800 text-white px-3 py-2 rounded-lg"
                >
                    {sidebarOpen ? "Close Menu" : "Open Menu"}
                </button>
            </div>

            {/* Mobile sidebar */}
            {sidebarOpen && (
                <div className="sm:hidden fixed inset-0 bg-gray-800 bg-opacity-90 z-10 p-6">
                    <ul>
                        <li
                            className="mb-2 text-white hover:text-indigo-400 cursor-pointer"
                            onClick={() => setSidebarOpen(false)}
                        >
                            Dashboard
                        </li>
                        <li
                            className="mb-2 text-white hover:text-indigo-400 cursor-pointer"
                            onClick={() => setSidebarOpen(false)}
                        >
                            Products
                        </li>
                        <li
                            className="mb-2 text-white hover:text-indigo-400 cursor-pointer"
                            onClick={() => setSidebarOpen(false)}
                        >
                            Sales
                        </li>
                        <li
                            className="mb-2 text-white hover:text-indigo-400 cursor-pointer"
                            onClick={() => setSidebarOpen(false)}
                        >
                            Settings
                        </li>
                    </ul>
                </div>
            )}

            {/* Main content */}
            <div className="flex-1 p-4 sm:p-6 w-full">
                <div className="max-w-3xl w-full mx-auto bg-white shadow-lg rounded-lg p-6">
                    <h2 className="text-2xl font-bold mb-6 text-center">Settings</h2>

                    {message && (
                        <p className="text-center text-sm mb-4 text-indigo-600">{message}</p>
                    )}

                    {/* Profile Form */}
                    <form onSubmit={saveProfile} className="mb-8 space-y-4">
                        <h3 className="text-lg font-semibold mb-2">Profile Information</h3>
                        <div>
                            <label className="block mb-1 font-medium">Username</label>
                            <input
                                type="text"
                                name="username"
                                value={profile.username}
                                onChange={handleProfileChange}
                                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Enter username"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 font-medium">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={profile.email}
                                onChange={handleProfileChange}
                                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Enter email"
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
                        >
                            Save Profile
                        </button>
                    </form>

                    {/* Password Form */}
                    <form onSubmit={changePassword} className="space-y-4">
                        <h3 className="text-lg font-semibold mb-2">Change Password</h3>
                        <div>
                            <label className="block mb-1 font-medium">Current Password</label>
                            <input
                                type="password"
                                name="currentPassword"
                                value={passwords.currentPassword}
                                onChange={handlePasswordChange}
                                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Enter current password"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 font-medium">New Password</label>
                            <input
                                type="password"
                                name="newPassword"
                                value={passwords.newPassword}
                                onChange={handlePasswordChange}
                                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Enter new password"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 font-medium">Confirm New Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={passwords.confirmPassword}
                                onChange={handlePasswordChange}
                                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                placeholder="Confirm new password"
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
                        >
                            Change Password
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Settings;
