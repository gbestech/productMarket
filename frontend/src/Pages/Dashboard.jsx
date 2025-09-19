import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // ✅ loading state
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        axios
            .get("http://127.0.0.1:8000/users/", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => {
                console.log("API Response:", res.data);

                // Handle if API returns array or single object
                if (Array.isArray(res.data) && res.data.length > 0) {
                    setUser(res.data[0]);
                } else {
                    setUser(res.data);
                }

                setLoading(false); // ✅ stop loading
            })
            .catch((err) => {
                console.error("Error fetching user:", err);

                if (err.response && err.response.status === 401) {
                    // ✅ Only logout if token is invalid
                    localStorage.removeItem("token");
                    navigate("/login");
                } else {
                    setLoading(false); // stop spinner even if error
                }
            });
    }, [navigate]);

    // 🔑 Logout Function
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    if (loading) {
        return (
            <div className="ml-64 p-6 min-h-screen bg-gray-100 mt-8 flex items-center justify-center">
                <p className="text-gray-500 text-lg">Loading user details...</p>
            </div>
        );
    }

    return (
        <div className="ml-64 p-6 min-h-screen bg-gray-100 mt-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">📊 Dashboard</h1>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition"
                >
                    Logout
                </button>
            </div>

            {user ? (
                <div className="bg-white shadow rounded-lg p-4 mb-6">
                    <h2 className="text-xl font-semibold">
                        Welcome back,{" "}
                        <span className="capitalize">
                            {user.fullname || user.username || user.email}
                        </span>{" "}
                        👋
                    </h2>
                    <p className="text-gray-600 mt-2">
                        Role:{" "}
                        <span className="font-medium">{user.role || "Not assigned"}</span> |{" "}
                        Department:{" "}
                        <span className="font-medium">{user.department || "Not assigned"}</span>
                    </p>
                </div>
            ) : (
                <p className="text-gray-500">⚠️ User data not available</p>
            )}

            {/* Example Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white shadow-md rounded-lg p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-700">Users</h3>
                    <p className="text-2xl font-bold text-blue-600 mt-2">150</p>
                </div>

                <div className="bg-white shadow-md rounded-lg p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-700">Departments</h3>
                    <p className="text-2xl font-bold text-green-600 mt-2">12</p>
                </div>

                <div className="bg-white shadow-md rounded-lg p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-700">Tasks</h3>
                    <p className="text-2xl font-bold text-red-600 mt-2">32</p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
