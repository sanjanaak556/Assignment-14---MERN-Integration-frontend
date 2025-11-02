import React, { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

function CaseList() {
  const [cases, setCases] = useState([]);
  const [userType, setUserType] = useState("");

  useEffect(() => {
    fetchCases();
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUserType(storedUser.usertype);
  }, []);

  //  Fetch all cases based on role
  const fetchCases = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get("/cases", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCases(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  //  Delete a case (Admins & Employees only)
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this case?")) return;
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/cases/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCases();
    } catch (err) {
      console.error(err);
    }
  };

  //  Colored Status Badge
  const getStatusBadge = (status) => {
    let color = "";
    if (status === "open") color = "bg-blue-100 text-blue-700";
    else if (status === "in-progress") color = "bg-yellow-100 text-yellow-700";
    else if (status === "closed") color = "bg-green-100 text-green-700";

    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${color}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Cases</h2>

        {/*  Customers view their cases  */}
        {userType !== "customer" && (
          <Link
            to="/cases/new"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Case
          </Link>
        )}
      </div>

      <div className="space-y-3">
        {cases.length === 0 && (
          <div className="bg-white p-4 rounded shadow">No cases found</div>
        )}

        {cases.map((c) => (
          <div
            key={c._id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <div className="font-semibold">{c.title}</div>
              <div className="text-sm text-gray-600">{c.description}</div>
              <div className="mt-1 flex items-center space-x-2 text-sm text-gray-600">
                {getStatusBadge(c.status)}
                {c.customer && (
                  <span className="text-gray-500">
                    • {`${c.customer.firstname || ""} ${c.customer.lastname || ""}`.trim() || c.customer.email || "Unnamed Customer"}

                  </span>
                )}
              </div>
            </div>

            <div className="space-x-2">
              <Link to={`/cases/${c._id}`} className="text-blue-600">
                View / Edit
              </Link>

              {/*  Only Admin or Employee can delete */}
              {(userType === "admin" || userType === "employee") && (
                <button
                  onClick={() => handleDelete(c._id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CaseList;

