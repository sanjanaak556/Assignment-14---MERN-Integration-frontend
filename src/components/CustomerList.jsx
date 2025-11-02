import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

function CustomerList() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/customers', { headers: { Authorization: `Bearer ${token}` } });
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await api.delete(`/customers/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchCustomers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Customers</h2>
        <Link to="/customers/new" className="bg-blue-600 text-white px-4 py-2 rounded">Add Customer</Link>
      </div>

      <div className="space-y-3">
        {customers.length === 0 && <div className="bg-white p-4 rounded shadow">No customers found</div>}
        {customers.map(c => (
          <div key={c._id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{c.name}</div>
              <div className="text-sm text-gray-600">{c.email} • {c.phone}</div>
            </div>
            <div className="space-x-2">
              <Link to={`/customers/${c._id}`} className="text-blue-600">Edit</Link>
              <button onClick={() => handleDelete(c._id)} className="text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomerList;
