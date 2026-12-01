
import React from "react";
import { NavLink, Link } from "react-router-dom";
import "../styles/Sidebar.css";

function Sidebar() {

    const openBankingAction = (action) => {
        window.dispatchEvent(
            new CustomEvent("open-banking-action", {
                detail: action
            })
        );
    };

    return (
        <aside className="sidebar">

            <div className="sidebar-brand">
                <h2>NOVA<span>.</span></h2>
                <p>SMART BANKING</p>
            </div>

            <div className="sidebar-menu">

                <p className="sidebar-heading">MENU</p>

                <NavLink to="/dashboard" className="sidebar-link">
                    <span>◈</span>
                    Dashboard
                </NavLink>

                <NavLink to="/profile" className="sidebar-link">
                    <span>♙</span>
                    My Profile
                </NavLink>

                <button
                    type="button"
                    className="sidebar-link sidebar-action-link"
                    onClick={() => openBankingAction("deposit")}
                >
                    <span>＋</span>
                    Deposit
                </button>

                <button
                    type="button"
                    className="sidebar-link sidebar-action-link"
                    onClick={() => openBankingAction("withdraw")}
                >
                    <span>－</span>
                    Withdraw
                </button>

                <NavLink to="/transactions" className="sidebar-link">
                    <span>⇄</span>
                    Transactions
                </NavLink>

            </div>

            <div className="sidebar-bottom">
                <Link to="/login" className="sidebar-logout">
                    <span>↪</span>
                    Logout
                </Link>
            </div>

        </aside>
    );
}

export default Sidebar;
