import React, { useState } from "react";
import api from "../api";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    username: "",
    password: "",
    usertype: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Simple validation
    if (
      !formData.firstname ||
      !formData.lastname ||
      !formData.email ||
      !formData.username ||
      !formData.password ||
      !formData.usertype
    ) {
      setError("Please fill out all fields");
      return;
    }

    try {
      const res = await api.post("/register", formData);
      setSuccess(res.data.message || "Registration successful!");
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md"
      >

        <h2 className="text-2xl font-bold text-center mb-4 text-blue-600">
          Register - digiSolutions
        </h2>

        {error && <p className="text-red-500 text-center mb-2">{error}</p>}
        {success && <p className="text-green-500 text-center mb-2">{success}</p>}

        <input
          type="text"
          name="firstname"
          placeholder="First Name"
          value={formData.firstname}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-2"
        />

        <input
          type="text"
          name="lastname"
          placeholder="Last Name"
          value={formData.lastname}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-2"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-2"
        />

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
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

        <select
          name="usertype"
          value={formData.usertype}
          onChange={handleChange}
          className="border p-2 rounded w-full mt-2"
        >
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="employee">Employee</option>
          <option value="customer">Customer</option>
        </select>

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded w-full mt-4 hover:bg-blue-700"
        >
          Register
        </button>

        <p className="text-center mt-2 mb-4 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-500 cursor-pointer"
          >
            Login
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

export default Register;


