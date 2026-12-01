
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Customer Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

// Admin Pages
import AdminLogin from "./Admin/pages/AdminLogin";
import AdminDashboard from "./Admin/pages/AdminDashboard";
import AdminManagement from "./Admin/pages/AdminManagement";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Customer Routes */}
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />

                {/* Admin Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/management" element={<AdminManagement />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
