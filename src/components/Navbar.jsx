import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        alert("Logged out successfully!");
        navigate("/login");
    };

    const handleBackToDashboard = () => {
        if (!user) return;
        if (user.usertype === "admin") navigate("/admindashboard");
        else if (user.usertype === "employee") navigate("/employeedashboard");
        else if (user.usertype === "customer") navigate("/customerdashboard");
    };

    return (
        <nav className="flex justify-between items-center p-4 bg-blue-400 text-white shadow-md">
            <h2
                className="text-2xl font-bold cursor-pointer"
                onClick={() => navigate("/")}
            >
                digiSolutions
            </h2>

            <div className="space-x-4 flex items-center">
                {token && user && !isDashboardPage && (
                    <button
                        onClick={handleBackToDashboard}
                        className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100 transition"
                    >
                        Back to Dashboard
                    </button>
                )}

                {!token && (
                    <>
                        <Link to="/login" className="hover:text-blue-700">
                            Login
                        </Link>
                        <Link to="/register" className="hover:text-blue-700">
                            Register
                        </Link>
                    </>
                )}

                {token && user && (
                    <>
                        <Link to="/profile" className="hover:text-blue-500">
                            Profile
                        </Link>
                        <button onClick={handleLogout} className="hover:text-blue-500">
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;

