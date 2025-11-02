import React from 'react';
import { Link } from 'react-router-dom';

function CustomerDashboard() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Customer Dashboard</h1>
      <div className="grid gap-4">
        <Link to="/mycases" className="p-6 bg-white rounded shadow">
          My Cases
        </Link>
      </div>
    </div>
  );
}

export default CustomerDashboard;



