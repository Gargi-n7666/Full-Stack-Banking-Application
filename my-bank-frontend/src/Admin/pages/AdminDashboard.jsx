
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";
import { getAllCustomers, getAllAccounts } from "../services/AdminService";

import "../styles/AdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const [customers, setCustomers] = useState([]);
    const [accounts, setAccounts] = useState([]);

    useEffect(() => {

        const admin = sessionStorage.getItem("loggedInAdmin");

        if (!admin) {
            navigate("/admin/login");
            return;
        }

        fetchDashboardData();

    }, [navigate]);

    const fetchDashboardData = async () => {

        try {
            const customerResponse = await getAllCustomers();
            const accountResponse = await getAllAccounts();

            setCustomers(customerResponse.data);
            setAccounts(accountResponse.data);

        } catch (error) {
            console.error("Dashboard data loading failed:", error);
        }
    };

    return (
        <div className="admin-dashboard-layout">

            <AdminSidebar />

            <main className="admin-dashboard-main">

                <AdminNavbar />

                <div className="admin-dashboard-content">

                    <div className="admin-dashboard-heading">
                        <p>OVERVIEW</p>
                        <h1>Admin Dashboard</h1>
                        <span>Welcome to your banking management portal.</span>
                    </div>

                    <div className="admin-stats-grid">

                        <div className="admin-stat-card">
                            <div className="admin-stat-icon">♙</div>
                            <p>Total Customers</p>
                            <h2>{customers.length}</h2>
                        </div>

                        <div className="admin-stat-card">
                            <div className="admin-stat-icon">▣</div>
                            <p>Total Bank Accounts</p>
                            <h2>{accounts.length}</h2>
                        </div>

                        <div className="admin-stat-card">
                            <div className="admin-stat-icon">₹</div>
                            <p>Total Bank Balance</p>
                            <h2>
                                ₹{accounts.reduce(
                                    (total, account) =>
                                        total + Number(account.balance || 0),
                                    0
                                ).toLocaleString("en-IN")}
                            </h2>
                        </div>

                    </div>

                    <div className="admin-dashboard-welcome">

                        <h2>Banking Overview</h2>

                        <p>
                            Monitor customer information and manage bank
                            accounts from your administration panel.
                        </p>

                        <button
                            onClick={() => navigate("/admin/management")}
                        >
                            Manage Customers & Accounts
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}

export default AdminDashboard;
