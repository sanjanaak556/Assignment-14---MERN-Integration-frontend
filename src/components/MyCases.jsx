import React, { useEffect, useState } from "react";
import api from "../api";
import { Link, useLocation } from "react-router-dom";

function MyCases() {
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const location = useLocation();

    useEffect(() => {
        fetchCases();
    }, [location]); //  Refresh when coming back from CreateCase

    const fetchCases = async () => {
        try {
            // Get current user’s role
            const profileRes = await api.get("/profile");
            const role = profileRes.data.usertype;

            let res;

            //  Call correct API based on role
            if (role === "customer") {
                res = await api.get("/cases/mycases");
            } else {
                res = await api.get("/cases"); // Admin/Employee can view all cases
            }

            console.log("Fetched cases:", res.data);
            setCases(res.data);
        } catch (err) {
            console.error("Error fetching cases:", err);
            setError("Failed to load your cases. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-6">Loading your cases...</div>;

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">My Cases</h2>
                <Link
                    to="/cases/new"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    + Create New Case
                </Link>
            </div>

            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
            )}

            {cases.length === 0 ? (
                <div className="bg-white p-4 rounded shadow mb-4">
                    <p>No cases found.</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {cases.map((c) => (
                        <div
                            key={c._id}
                            className="bg-white p-4 rounded shadow flex justify-between items-center"
                        >
                            <div>
                                <div className="font-semibold">{c.title}</div>
                                <div className="text-sm text-gray-600">
                                    {c.description || "No description"}
                                </div>
                                <div className="text-sm text-gray-500 mt-1">
                                    Status: {c.status}
                                </div>
                            </div>
                            <div className="space-x-2">
                                <Link
                                    to={`/cases/${c._id}`}
                                    className="text-blue-600 hover:underline"
                                >
                                    Edit
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyCases;






