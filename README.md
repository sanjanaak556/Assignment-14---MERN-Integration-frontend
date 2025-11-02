
---

## 🌐 **Frontend README (client/README.md)**

# DigiSolutions CRM - Frontend

The frontend of **DigiSolutions CRM** is a responsive and user-friendly web interface built using **React.js** and **Tailwind CSS / Bootstrap**.  
It provides role-based dashboards for **Admins, Employees, and Customers** to interact with the backend API seamlessly.

---

## 💡 Project Overview

The frontend acts as the **user interface** for managing customer relationships and digital gadget complaints.  
It communicates with the backend API using **Axios** and ensures users see only the features relevant to their roles.

The goal is to make **customer service management** easier through:
- Organized dashboards
- Simple forms
- Real-time data updates
- Role-based protected routes

---

## ✨ Key Features

### 🔐 User Authentication
- Login and registration forms with field validation
- JWT token stored in **localStorage**
- Protected routes to prevent unauthorized access

### 📊 Role-Based Dashboards
- **Admin Dashboard:** View and manage all customers and cases  
- **Employee Dashboard:** Handle customer-related tasks and case updates  
- **Customer Dashboard:** Submit and track gadget complaints  

### 🧩 Components
- **Navbar** → Displays navigation links dynamically based on user type  
- **ProtectedRoute** → Restricts page access based on authentication  
- **Profile Page** → Displays logged-in user’s details  
- **Customer & Case Components** → CRUD operations using backend API

### 🖥️ Responsive Design
- Clean, simple interface styled with **Bootstrap** or **Tailwind CSS**
- Works on desktops and mobile screens

---

## 🔧 Technologies Used
- **React.js** – Frontend library
- **Vite** – Fast development server and bundler
- **Axios** – API communication
- **React Router DOM** – Page routing
- **Bootstrap / Tailwind CSS** – Styling and layout
- **LocalStorage** – Token persistence

---


