import React, { useEffect, useState } from "react";
import api from "../api";
import { useParams, useNavigate } from "react-router-dom";

function CustomerForm({ onSuccess }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (id) {
            // fetch existing customer
            api
                .get(`/customers/${id}`)
                .then((res) => setFormData(res.data))
                .catch((err) => console.error("Error fetching customer:", err));
        }
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            if (id) {
                // Update existing customer
                await api.put(`/customers/${id}`, formData);
                setSuccess("Customer updated successfully!");
            } else {
                // Add new customer
                await api.post("/customers", formData);
                setSuccess("Customer added successfully!");
            }

            if (onSuccess) onSuccess();
            navigate("/customers");
        } catch (err) {
            setError(err.response?.data?.message || "Error saving customer");
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded shadow-md max-w-md mx-auto"
        >
            <h2 className="text-xl font-bold mb-4 text-blue-600">
                {id ? "Edit Customer" : "Add Customer"}
            </h2>

            {error && <p className="text-red-500">{error}</p>}
            {success && <p className="text-green-500">{success}</p>}

            <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="border p-2 rounded w-full mt-2"
                required
            />

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="border p-2 rounded w-full mt-2"
                required
            />

            <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="border p-2 rounded w-full mt-2"
            />

            <button
                type="submit"
                className="bg-blue-600 text-white p-2 rounded w-full mt-4 hover:bg-blue-700"
            >
                {id ? "Update" : "Add"}
            </button>
        </form>
    );
}

export default CustomerForm;
