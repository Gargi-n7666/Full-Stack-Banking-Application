
import React, { useState } from "react";
import { adminLogin } from "../services/AdminService";
import "../styles/AdminLogin.css";

function AdminLogin() {

    const [adminData, setAdminData] = useState({
        username: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setAdminData({
            ...adminData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await adminLogin(adminData);

            sessionStorage.setItem(
                "loggedInAdmin",
                JSON.stringify(response.data)
            );

            window.location.href = "/admin/dashboard";

        } catch (error) {
            setError(
                error.response?.data?.message || "Invalid username or password"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-page">

            <div className="admin-login-card">

                <div className="admin-login-header">
                    <div className="admin-logo">B</div>

                    <p className="admin-login-subtitle">
                        BANKING MANAGEMENT SYSTEM
                    </p>

                    <h1>Admin Portal</h1>

                    <p>Sign in to manage your banking operations</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="admin-form-group">
                        <label>Username</label>

                        <input
                            type="text"
                            name="username"
                            placeholder="Enter admin username"
                            value={adminData.username}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="admin-form-group">
                        <label>Password</label>

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={adminData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {error && (
                        <p className="admin-login-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="admin-login-button"
                    >
                        {loading ? "Signing In..." : "Sign In"}
                    </button>

                </form>

                <div className="admin-login-footer">
                    Authorized personnel only
                </div>

            </div>

        </div>
    );
}

export default AdminLogin;
