import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch (e) {
    return null;
  }
};

function ProtectedRoute({ roles }) {
  const token = localStorage.getItem('token');
  const user = getUser();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // if roles provided, check membership
  if (roles && roles.length > 0 && !roles.includes(user.usertype)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;



