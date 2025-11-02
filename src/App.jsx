import './App.css';
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import Profile from './components/Profile';
import CustomerList from './components/CustomerList';
import CaseList from './components/CaseList';
import CaseForm from './components/CaseForm';
import EmployeeList from './components/EmployeeList';
import CustomerForm from './components/customerForm';
import MyCases from './components/MyCases';
import CreateCase from './components/CreateCase';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />

          {/* Dashboards */}
          <Route path="/admindashboard" element={<AdminDashboard />} />
          <Route path="/employeedashboard" element={<EmployeeDashboard />} />
          <Route path="/customerdashboard" element={<CustomerDashboard />} />

          {/* Customer case routes */}
          <Route path="/mycases" element={<MyCases />} />
          <Route path="/cases/new" element={<CreateCase />} />

          {/* Customer management (admin) */}
          <Route path="/customers" element={<CustomerList />} />
          <Route path="/customers/new" element={<CustomerForm />} />
          <Route path="/customers/:id" element={<CustomerForm />} />

          {/* Case management (admin/employee) */}
          <Route path="/cases" element={<CaseList />} />
          <Route path="/cases/:id" element={<CaseForm />} />

          {/* Employees (admin) */}
          <Route path="/employees" element={<EmployeeList />} />
        </Route>

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;




