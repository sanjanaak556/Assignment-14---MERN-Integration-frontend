import React, { useEffect, useState } from 'react';
import api from '../api';

function EmployeeList() {
  const [users, setUsers] = useState([]);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/users', { headers: { Authorization: `Bearer ${token}` } });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete user?')) return;
    try {
      const token = localStorage.getItem('token');
      await api.delete(`/users/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Users / Employees</h2>
      <div className="space-y-2">
        {users.map(u => (
          <div key={u._id} className="bg-white p-3 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{u.firstname} {u.lastname}</div>
              <div className="text-sm text-gray-600">{u.email} • {u.usertype}</div>
            </div>
            <div className="space-x-2">
              <button onClick={() => handleDelete(u._id)} className="text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmployeeList;
