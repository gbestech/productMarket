// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//     const [formData, setFormData] = useState({ email: "", password: "" });
//     const [error, setError] = useState("");
//     const navigate = useNavigate();

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await axios.post("http://127.0.0.1:8000/login/", formData);
//             localStorage.setItem("token", res.data.access); // Save token
//             navigate("/dashboard"); // Redirect to dashboard
//         } catch (err) {
//             setError("Invalid email or password");
//         }
//     };

//     return (
//         <div className="flex items-center justify-center h-screen bg-gray-100">
//             <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-80">
//                 <h2 className="text-xl font-bold mb-4">Login</h2>
//                 {error && <p className="text-red-500">{error}</p>}
//                 <input
//                     type="email"
//                     name="email"
//                     placeholder="Email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     className="w-full p-2 mb-2 border rounded"
//                     required
//                 />
//                 <input
//                     type="password"
//                     name="password"
//                     placeholder="Password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     className="w-full p-2 mb-2 border rounded"
//                     required
//                 />
//                 <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">
//                     Login
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default Login;


// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//     const [formData, setFormData] = useState({ email: "", password: "" });
//     const [error, setError] = useState("");
//     const navigate = useNavigate();

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await axios.post(
//                 "http://127.0.0.1:8000/login/",
//                 formData,
//                 {
//                     headers: { "Content-Type": "application/json" },
//                 }
//             );

//             // Save token and maybe extra user info
//             localStorage.setItem("token", res.data.access);
//             localStorage.setItem("fullname", res.data.fullname || "");
//             localStorage.setItem("role", res.data.role || "");
//             localStorage.setItem("department", res.data.department || "");

//             navigate("/dashboard"); // Redirect
//         } catch (err) {
//             if (err.response && err.response.data.error) {
//                 setError(err.response.data.error);
//             } else {
//                 setError("Invalid email or password");
//             }
//         }
//     };

//     return (
//         <div className="flex items-center justify-center h-screen bg-gray-100">
//             <form
//                 onSubmit={handleSubmit}
//                 className="bg-white p-6 rounded shadow-md w-80"
//             >
//                 <h2 className="text-xl font-bold mb-4">Login</h2>
//                 {error && <p className="text-red-500 mb-2">{error}</p>}
//                 <input
//                     type="email"
//                     name="email"
//                     placeholder="Email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     className="w-full p-2 mb-2 border rounded"
//                     required
//                 />
//                 <input
//                     type="password"
//                     name="password"
//                     placeholder="Password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     className="w-full p-2 mb-2 border rounded"
//                     required
//                 />
//                 <button
//                     type="submit"
//                     className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
//                 >
//                     Login
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default Login;

// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const API_URL = "http://127.0.0.1:8000/login/";

// const Login = () => {
//     const [formData, setFormData] = useState({ email: "", password: "" });
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");
//     const navigate = useNavigate();

//     // Input handler
//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     // Submit handler
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError("");
//         setLoading(true);

//         try {
//             const res = await axios.post(API_URL, formData, {
//                 headers: { "Content-Type": "application/json" },
//             });

//             // Save token + user info in localStorage
//             localStorage.setItem("token", res.data.access);
//             localStorage.setItem("fullname", res.data.fullname || "");
//             localStorage.setItem("role", res.data.role || "");
//             localStorage.setItem("department", res.data.department || "");

//             navigate("/dashboard"); // Redirect after login
//         } catch (err) {
//             if (err.response && err.response.data.error) {
//                 setError(err.response.data.error);
//             } else {
//                 setError("Invalid email or password");
//             }
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="flex items-center justify-center h-screen bg-gray-100">
//             <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg">
//                 <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

//                 {error && (
//                     <p className="text-red-500 text-center mb-4 font-medium">
//                         {error}
//                     </p>
//                 )}

//                 <form onSubmit={handleSubmit} className="space-y-4">
//                     <div>
//                         <label className="block mb-1 font-medium">Email</label>
//                         <input
//                             type="email"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             required
//                             className="w-full border rounded-lg px-3 py-2"
//                         />
//                     </div>

//                     <div>
//                         <label className="block mb-1 font-medium">Password</label>
//                         <input
//                             type="password"
//                             name="password"
//                             value={formData.password}
//                             onChange={handleChange}
//                             required
//                             className="w-full border rounded-lg px-3 py-2"
//                         />
//                     </div>

//                     <button
//                         type="submit"
//                         disabled={loading}
//                         className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
//                     >
//                         {loading ? "Logging in..." : "Login"}
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default Login;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://127.0.0.1:8000/login/";

const Login = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    // Input handler
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Submit handler with better error handling
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        // Debug: Log what we're sending
        console.log("Attempting login with:", {
            email: formData.email,
            password: "***" // Don't log actual password
        });

        try {
            const res = await axios.post(API_URL, formData, {
                headers: {
                    "Content-Type": "application/json"
                },
                timeout: 10000, // 10 second timeout
            });

            console.log("Login response:", res.data);

            // Check if we got the expected response structure
            if (res.data.access) {
                // Save token + user info in localStorage
                localStorage.setItem("token", res.data.access);
                localStorage.setItem("refresh_token", res.data.refresh || "");
                localStorage.setItem("fullname", res.data.fullname || "");
                localStorage.setItem("role", res.data.role || "");
                localStorage.setItem("department", res.data.department || "");

                console.log("Login successful, redirecting to dashboard");
                navigate("/dashboard"); // Redirect after login
            } else {
                setError("Invalid response from server");
            }

        } catch (err) {
            console.error("Login error:", err);

            // Handle different types of errors
            if (err.response) {
                // Server responded with error status
                console.log("Error response:", err.response.data);
                console.log("Error status:", err.response.status);

                if (err.response.status === 401) {
                    setError(err.response.data.error || "Invalid email or password");
                } else if (err.response.status === 400) {
                    setError(err.response.data.error || "Please check your input");
                } else if (err.response.status >= 500) {
                    setError("Server error. Please try again later.");
                } else {
                    setError(err.response.data.error || "Login failed");
                }
            } else if (err.request) {
                // Request made but no response received
                console.log("No response received:", err.request);
                setError("Cannot connect to server. Please check your connection.");
            } else {
                // Something else happened
                console.log("Request error:", err.message);
                setError("An unexpected error occurred");
            }
        } finally {
            setLoading(false);
        }
    };

    // Test connection function (for debugging)
    const testConnection = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/');
            console.log("Server connection test:", response.status);
        } catch (err) {
            console.error("Server connection failed:", err);
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        <p className="text-sm font-medium">{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block mb-1 font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Enter your password"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${loading
                                ? "bg-gray-400 cursor-not-allowed text-white"
                                : "bg-blue-500 hover:bg-blue-600 text-white"
                            }`}
                    >
                        {loading ? (
                            <div className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Logging in...
                            </div>
                        ) : (
                            "Login"
                        )}
                    </button>
                </form>

              
            </div>
        </div>
    );
};

export default Login;