
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../../admin/styles/AdminSidebar.css";

function AdminSidebar() {

    const navigate = useNavigate();

    const handleLogout = () => {
        sessionStorage.removeItem("loggedInAdmin");
        navigate("/admin/login");
    };

    return (
        <aside className="admin-sidebar">

            <div className="admin-sidebar-logo">
                <div className="admin-sidebar-logo-icon">B</div>
                <div>
                    <h2>BankPro</h2>
                    <p>ADMINISTRATION</p>
                </div>
            </div>

            <div className="admin-sidebar-menu">

                <p className="admin-menu-label">MAIN MENU</p>

                <NavLink
                    to="/admin/dashboard"
                    className={({ isActive }) =>
                        isActive ? "admin-menu-link active" : "admin-menu-link"
                    }
                >
                    <span>▦</span>
                    Dashboard
                </NavLink>

                <NavLink
                    to="/admin/management"
                    className={({ isActive }) =>
                        isActive ? "admin-menu-link active" : "admin-menu-link"
                    }
                >
                    <span>♙</span>
                    Customers & Accounts
                </NavLink>

            </div>

            <div className="admin-sidebar-bottom">

                <button onClick={handleLogout}>
                    <span>↪</span>
                    Logout
                </button>

            </div>

        </aside>
    );
}

export default AdminSidebar;
