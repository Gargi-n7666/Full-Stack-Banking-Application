
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminSidebar from "../components/AdminSidebar";
import AdminNavbar from "../components/AdminNavbar";

import {
    getAllCustomers,
    getAllAccounts,
    getCustomerById,
    updateCustomer
} from "../services/AdminService";

import "../styles/AdminManagement.css";

function AdminManagement() {
    const navigate = useNavigate();

    const [customers, setCustomers] = useState([]);
    const [accounts, setAccounts] = useState([]);

    const [activeTab, setActiveTab] = useState("customers");
    const [searchTerm, setSearchTerm] = useState("");

    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [editData, setEditData] = useState({});

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const admin = sessionStorage.getItem("loggedInAdmin");

        if (!admin) {
            navigate("/admin/login");
            return;
        }

        fetchManagementData();
    }, [navigate]);

    const fetchManagementData = async () => {
        try {
            setLoading(true);
            setError("");

            const [customerResponse, accountResponse] =
                await Promise.all([
                    getAllCustomers(),
                    getAllAccounts()
                ]);

            setCustomers(customerResponse.data || []);
            setAccounts(accountResponse.data || []);

        } catch (err) {
            console.error("Management data loading failed:", err);
            setError("Unable to load management data.");
        } finally {
            setLoading(false);
        }
    };

    const filteredCustomers = useMemo(() => {
        const term = searchTerm.toLowerCase();

        return customers.filter(customer =>
            Object.values(customer).some(value =>
                value !== null &&
                value !== undefined &&
                String(value).toLowerCase().includes(term)
            )
        );
    }, [customers, searchTerm]);

    const filteredAccounts = useMemo(() => {
        const term = searchTerm.toLowerCase();

        return accounts.filter(account =>
            Object.values(account).some(value =>
                value !== null &&
                value !== undefined &&
                String(value).toLowerCase().includes(term)
            )
        );
    }, [accounts, searchTerm]);

    const openCustomer = async (customer) => {
        try {
            setError("");
            setSuccess("");

            const response = await getCustomerById(customer.id);

            setSelectedCustomer(response.data);
            setEditData({ ...response.data });

        } catch (err) {
            console.error("Customer details loading failed:", err);
            setError("Unable to load customer details.");
        }
    };

    const handleInputChange = (field, value) => {
        setEditData(previous => ({
            ...previous,
            [field]: value
        }));
    };

    const handleUpdateCustomer = async (event) => {
        event.preventDefault();

        if (!selectedCustomer?.id) return;

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            await updateCustomer(selectedCustomer.id, editData);

            setSuccess("Customer updated successfully!");

            setSelectedCustomer({ ...editData });

            await fetchManagementData();

        } catch (err) {
            console.error("Customer update failed:", err);

            setError(
                err.response?.data?.message ||
                "Customer update failed. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const renderValue = (value) => {
        if (value === null || value === undefined || value === "") {
            return "—";
        }

        if (typeof value === "object") {
            return JSON.stringify(value);
        }

        return String(value);
    };

    const renderTable = (data, emptyMessage) => {
        if (!data.length) {
            return <p className="admin-empty">{emptyMessage}</p>;
        }

        const fields = Object.keys(data[0]).filter(field =>
            typeof data[0][field] !== "object" ||
            data[0][field] === null
        );

        return (
            <div className="admin-table-wrapper">
                <table className="admin-management-table">
                    <thead>
                        <tr>
                            {fields.map(field => (
                                <th key={field}>
                                    {field}
                                </th>
                            ))}

                            {activeTab === "customers" && (
                                <th>Action</th>
                            )}
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((item, index) => (
                            <tr key={item.id ?? index}>
                                {fields.map(field => (
                                    <td key={field}>
                                        {renderValue(item[field])}
                                    </td>
                                ))}

                                {activeTab === "customers" && (
                                    <td>
                                        <button
                                            className="admin-view-btn"
                                            onClick={() => openCustomer(item)}
                                        >
                                            View / Edit
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="admin-dashboard-layout">

            <AdminSidebar />

            <main className="admin-dashboard-main">

                <AdminNavbar />

                <div className="admin-management-content">

                    {/* Page Heading */}
                    <div className="admin-management-heading">
                        <div>
                            <p className="admin-management-subtitle">
                                ADMINISTRATION
                            </p>

                            <h1>Customer & Account Management</h1>

                            <p className="admin-management-description">
                                Manage registered customers and their bank accounts.
                            </p>
                        </div>

                        <button
                            className="admin-refresh-btn"
                            onClick={fetchManagementData}
                        >
                            ↻ Refresh Data
                        </button>
                    </div>

                    {/* Statistics */}
                    <div className="admin-management-stats">

                        <div className="admin-management-stat-card">
                            <span className="admin-stat-icon">♙</span>
                            <div>
                                <p>Total Customers</p>
                                <h2>{customers.length}</h2>
                            </div>
                        </div>

                        <div className="admin-management-stat-card">
                            <span className="admin-stat-icon">▣</span>
                            <div>
                                <p>Total Bank Accounts</p>
                                <h2>{accounts.length}</h2>
                            </div>
                        </div>

                    </div>

                    {/* Messages */}
                    {error && (
                        <div className="admin-message admin-error">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="admin-message admin-success">
                            {success}
                        </div>
                    )}

                    {/* Management Panel */}
                    <section className="admin-management-panel">

                        <div className="admin-management-toolbar">

                            <div className="admin-management-tabs">

                                <button
                                    className={
                                        activeTab === "customers"
                                            ? "admin-tab active"
                                            : "admin-tab"
                                    }
                                    onClick={() => {
                                        setActiveTab("customers");
                                        setSearchTerm("");
                                    }}
                                >
                                    Customers
                                </button>

                                <button
                                    className={
                                        activeTab === "accounts"
                                            ? "admin-tab active"
                                            : "admin-tab"
                                    }
                                    onClick={() => {
                                        setActiveTab("accounts");
                                        setSearchTerm("");
                                    }}
                                >
                                    Bank Accounts
                                </button>

                            </div>

                            <input
                                className="admin-management-search"
                                type="text"
                                placeholder={
                                    activeTab === "customers"
                                        ? "Search customers..."
                                        : "Search bank accounts..."
                                }
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />

                        </div>

                        <div className="admin-management-table-heading">
                            <h2>
                                {activeTab === "customers"
                                    ? "Registered Customers"
                                    : "Bank Accounts"}
                            </h2>

                            <span>
                                {activeTab === "customers"
                                    ? filteredCustomers.length
                                    : filteredAccounts.length} Records
                            </span>
                        </div>

                        {loading ? (
                            <div className="admin-loading">
                                Loading management data...
                            </div>
                        ) : (
                            activeTab === "customers"
                                ? renderTable(
                                    filteredCustomers,
                                    "No customers found."
                                )
                                : renderTable(
                                    filteredAccounts,
                                    "No bank accounts found."
                                )
                        )}

                    </section>

                    {/* Customer Edit Section */}
                    {selectedCustomer && activeTab === "customers" && (

                        <section className="admin-customer-edit-panel">

                            <div className="admin-edit-heading">
                                <div>
                                    <p>CUSTOMER INFORMATION</p>
                                    <h2>Edit Customer Details</h2>
                                </div>

                                <button
                                    className="admin-close-btn"
                                    onClick={() => {
                                        setSelectedCustomer(null);
                                        setEditData({});
                                    }}
                                >
                                    ✕ Close
                                </button>
                            </div>

                            <form onSubmit={handleUpdateCustomer}>

                                <div className="admin-edit-form-grid">

                                    {Object.entries(editData)
                                        .filter(([field, value]) => (
                                            field !== "id" &&
                                            (typeof value === "string" ||
                                                typeof value === "number")
                                        ))
                                        .map(([field, value]) => (

                                            <div
                                                className="admin-form-group"
                                                key={field}
                                            >
                                                <label>{field}</label>

                                                <input
                                                    type={
                                                        typeof value === "number"
                                                            ? "number"
                                                            : "text"
                                                    }
                                                    value={value ?? ""}
                                                    onChange={e =>
                                                        handleInputChange(
                                                            field,
                                                            typeof value === "number"
                                                                ? Number(e.target.value)
                                                                : e.target.value
                                                        )
                                                    }
                                                />
                                            </div>

                                        ))}

                                </div>

                                <button
                                    type="submit"
                                    className="admin-save-btn"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Updating..."
                                        : "Save Customer Changes"}
                                </button>

                            </form>

                        </section>

                    )}

                </div>

            </main>

        </div>
    );
}

export default AdminManagement;
