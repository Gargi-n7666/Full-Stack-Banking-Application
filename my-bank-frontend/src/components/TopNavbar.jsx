
import React from "react";
import { useNavigate } from "react-router-dom";

import "../styles/TopNavbar.css";

function TopNavbar() {
    const navigate = useNavigate();

    return (
        <header className="top-navbar">

            <div className="navbar-search">
                <span>⌕</span>
                <input
                    type="text"
                    placeholder="Search anything..."
                />
            </div>

            <div className="navbar-actions">

                {/* Admin Option */}
                <button
                    className="admin-navbar-btn"
                    onClick={() => navigate("/admin/login")}
                >
                    <span>⚙</span>
                    <span>Admin Panel</span>
                </button>

                {/* Notifications */}
                <div className="navbar-notification">
                    <span>♧</span>
                </div>

                {/* Customer Profile */}
                <div className="navbar-profile">

                    <div className="profile-avatar">
                        C
                    </div>

                    <div className="profile-info">
                        <h4>Customer</h4>
                        <p>Premium Account</p>
                    </div>

                    <span className="profile-arrow">⌄</span>

                </div>

            </div>

        </header>
    );
}

export default TopNavbar;
