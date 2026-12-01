
import React from "react";
import "../../admin/styles/AdminNavbar.css";

function AdminNavbar() {

    const admin = JSON.parse(
        sessionStorage.getItem("loggedInAdmin") || "{}"
    );

    return (
        <header className="admin-navbar">

            <div className="admin-navbar-left">
                <h3>Administration</h3>
                <p>Banking Management System</p>
            </div>

            <div className="admin-navbar-profile">

                <div className="admin-navbar-avatar">
                    A
                </div>

                <div className="admin-navbar-user">
                    <h4>{admin.username || "Admin"}</h4>
                    <p>Administrator</p>
                </div>

            </div>

        </header>
    );
}

export default AdminNavbar;
