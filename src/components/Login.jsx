import React, { useState } from "react";
import api from "../api";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter email and password");
      return;
    }

    try {
      const res = await api.post("/login", formData);
      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login successful!");

      if (user.usertype === "admin") navigate("/admindashboard");
      else if (user.usertype === "customer") navigate("/customerdashboard");
      else navigate("/employeedashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-4 text-blue-600">
          Login - digiSolutions
        </h2>

        {error && <p className="text-red-500 text-center mb-2">{error}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-2"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-2"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded w-full mt-4 hover:bg-blue-700"
        >
          Login
        </button>

        <p className="text-center mt-2 mb-4 text-sm">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            className="text-blue-500 cursor-pointer"
          >
            Register
          </span>
        </p>


        {/* Back to Home Button  */}
        <Link
          to="/"
          className="mb-6 px-5 py-2 font-medium rounded-lg shadow-md"
        >
          ← Back to Home
        </Link>

      </form>
    </div>
  );
}

export default Login;
