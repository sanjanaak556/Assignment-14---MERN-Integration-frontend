import React from 'react';
import { Link } from 'react-router-dom';

function EmployeeDashboard() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Employee Dashboard</h1>

      <div className="grid md:grid-cols-2 gap-4">
        <Link to="/customers" className="p-6 bg-white rounded shadow">Customers</Link>
        <Link to="/cases" className="p-6 bg-white rounded shadow">Cases</Link>
      </div>
    </div>
  );
}

export default EmployeeDashboard;

