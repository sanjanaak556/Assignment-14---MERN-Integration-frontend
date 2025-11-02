import React from 'react';
import { Link } from 'react-router-dom';

function AdminDashboard() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <Link to="/customers" className="p-6 bg-white rounded shadow">Manage Customers</Link>
        <Link to="/cases" className="p-6 bg-white rounded shadow">Manage Cases</Link>
        <Link to="/employees" className="p-6 bg-white rounded shadow">Manage Users</Link>
      </div>
    </div>
  );
}

export default AdminDashboard;

