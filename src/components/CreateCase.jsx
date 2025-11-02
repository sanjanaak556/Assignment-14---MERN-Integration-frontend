import React, { useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

function CreateCase() {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        customer: "",
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [customers, setCustomers] = useState([]);
    const [userType, setUserType] = useState("");
    const navigate = useNavigate();

    //  Fetch logged-in user type
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await api.get("/profile");
                setUserType(res.data.usertype);

                // If admin or employee, fetch customers
                if (res.data.usertype === "admin" || res.data.usertype === "employee") {
                    const customersRes = await api.get("/customers");
                    setCustomers(customersRes.data);
                }
            } catch (err) {
                console.error("Error fetching user or customers:", err);
            }
        };
        fetchUser();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!formData.title || !formData.description) {
            return setError("Title and description are required");
        }

        try {
            const res = await api.post("/cases", formData);
            setSuccess("Case created successfully!");
            setTimeout(() => navigate("/mycases"), 1500);
        } catch (err) {
            console.error("Error creating case:", err);
            setError("Failed to create case. Please try again.");
        }
    };

    return (
        <div className="p-6 max-w-2xl mx-auto bg-white rounded shadow mt-8">
            <h2 className="text-2xl font-bold mb-4 text-center">Create New Case</h2>

            {error && (
                <div className="bg-red-100 text-red-700 p-2 mb-3 rounded">{error}</div>
            )}
            {success && (
                <div className="bg-green-100 text-green-700 p-2 mb-3 rounded">
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {/*  For admin or employee: show customer selection */}
                {(userType === "admin" || userType === "employee") && (
                    <div>
                        <label className="block font-medium">Select Customer</label>
                        <select
                            name="customer"
                            value={formData.customer}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:ring focus:ring-blue-200"
                        >
                            <option value="">-- Choose Customer --</option>
                            {customers.map((cust) => (
                                <option key={cust._id} value={cust._id}>
                                    {cust.firstname} {cust.lastname} ({cust.email})
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                <div>
                    <label className="block font-medium">Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:ring focus:ring-blue-200"
                        placeholder="Enter case title"
                    />
                </div>

                <div>
                    <label className="block font-medium">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        className="w-full border border-gray-300 rounded px-3 py-2 mt-1 focus:ring focus:ring-blue-200"
                        placeholder="Describe your issue..."
                    ></textarea>
                </div>

                <div className="text-center">
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
                    >
                        Submit
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CreateCase;

