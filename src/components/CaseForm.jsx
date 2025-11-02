import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate, useParams } from "react-router-dom";

function CaseForm() {
  const [data, setData] = useState({
    title: "",
    description: "",
    status: "open",
    customer: "",
  });
  const [customers, setCustomers] = useState([]);
  const navigate = useNavigate();
  const { id } = useParams();

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const isCustomer = user?.usertype === "customer";

  useEffect(() => {
    if (!isCustomer) fetchCustomers();
    if (id) fetchCase();
  }, [id]);

  const fetchCustomers = async () => {
    try {
      const res = await api.get("/customers", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCustomers(res.data);
    } catch (err) {
      console.error("Error fetching customers:", err);
    }
  };

  const fetchCase = async () => {
    try {
      const res = await api.get(`/cases/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setData(res.data);
    } catch (err) {
      console.error("Error fetching case:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const caseData = { ...data };

      //  Automatically attach logged-in customer ID if customer is creating a case
      if (isCustomer && user?._id) {
        caseData.customer = user._id;
      }

      if (id) {
        await api.put(`/cases/${id}`, caseData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await api.post("/cases", caseData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      //  Redirect correctly for each role
      navigate(isCustomer ? "/mycases" : "/cases");
    } catch (err) {
      console.error("Error submitting case:", err);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">
        {id ? "Edit Case" : "Create Case"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow space-y-3"
      >
        <input
          value={data.title}
          onChange={(e) => setData({ ...data, title: e.target.value })}
          placeholder="Title"
          className="border p-2 w-full"
          required
        />

        <textarea
          value={data.description}
          onChange={(e) => setData({ ...data, description: e.target.value })}
          placeholder="Description"
          className="border p-2 w-full"
        />

        {/* Only show these for Admin/Employee */}
        {!isCustomer && (
          <>
            <select
              value={data.status}
              onChange={(e) => setData({ ...data, status: e.target.value })}
              className="border p-2 w-full"
            >
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>

            <select
              value={data.customer || ""}
              onChange={(e) => setData({ ...data, customer: e.target.value })}
              className="border p-2 w-full"
            >
              <option value="">Select Customer</option>
              {customers.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </>
        )}

        <div className="flex justify-between">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            {id ? "Update" : "Create"}
          </button>
          <button
            type="button"
            onClick={() => navigate(isCustomer ? "/mycases" : "/cases")}
            className="px-4 py-2 rounded border"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default CaseForm;

