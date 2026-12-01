
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TransactionService from "../services/TransactionService";
import "../styles/Quickaction.css";

function Quickaction() {
    const navigate = useNavigate();

    const [activeAction, setActiveAction] = useState(null);
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const actions = [
        {
            title: "Deposit Money",
            description: "Add money to your account",
            icon: "＋",
            color: "deposit",
            type: "deposit"
        },
        {
            title: "Withdraw Money",
            description: "Withdraw funds securely",
            icon: "－",
            color: "withdraw",
            type: "withdraw"
        },
        {
            title: "Transactions",
            description: "View your transaction history",
            icon: "⇄",
            color: "transactions",
            path: "/transactions"
        },
        {
            title: "My Profile",
            description: "Manage your account details",
            icon: "♙",
            color: "profile",
            path: "/profile"
        }
    ];

    const handleActionClick = (action) => {
        if (action.path) {
            navigate(action.path);
            return;
        }

        setActiveAction((current) =>
            current === action.type ? null : action.type
        );

        setAmount("");
        setError("");
        setSuccess("");
    };

    const handleTransaction = async (e) => {
        e.preventDefault();

        const transactionAmount = Number(amount);

        if (!amount || !Number.isFinite(transactionAmount) || transactionAmount <= 0) {
            setError("Please enter a valid amount greater than zero.");
            return;
        }

        const storedCustomer = sessionStorage.getItem("loggedInCustomer");

        if (!storedCustomer) {
            setError("Customer session not found. Please log in again.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const customer = JSON.parse(storedCustomer);

            if (!customer.id) {
                throw new Error("Invalid customer session.");
            }

            if (activeAction === "deposit") {
                await TransactionService.deposit(customer.id, transactionAmount);
                setSuccess("Money deposited successfully!");
            } else {
                await TransactionService.withdraw(customer.id, transactionAmount);
                setSuccess("Money withdrawn successfully!");
            }

            setAmount("");

            window.dispatchEvent(new Event("banking-data-updated"));

        } catch (err) {
            console.error("Transaction Error:", err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.response?.data ||
                err.message ||
                "Transaction failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="quick-actions-section">

            <div className="quick-actions-header">
                <div>
                    <p className="quick-actions-subtitle">BANKING SERVICES</p>
                    <h2>Quick Actions</h2>
                </div>
            </div>

            <div className="quick-actions-grid">

                {actions.map((action) => (
                    <button
                        type="button"
                        className={`quick-action-card ${
                            activeAction === action.type ? "active" : ""
                        }`}
                        key={action.title}
                        onClick={() => handleActionClick(action)}
                    >
                        <div className={`quick-action-icon ${action.color}`}>
                            {action.icon}
                        </div>

                        <div className="quick-action-info">
                            <h3>{action.title}</h3>
                            <p>{action.description}</p>
                        </div>

                        <span className="quick-action-arrow">
                            {action.type
                                ? activeAction === action.type ? "−" : "→"
                                : "→"}
                        </span>
                    </button>
                ))}

            </div>

            {activeAction && (
                <div className="transaction-panel">

                    <div className="transaction-panel-header">
                        <div>
                            <p className="quick-actions-subtitle">
                                BANKING TRANSACTION
                            </p>

                            <h3>
                                {activeAction === "deposit"
                                    ? "Deposit Money"
                                    : "Withdraw Money"}
                            </h3>

                            <p>
                                {activeAction === "deposit"
                                    ? "Enter the amount you want to add to your account."
                                    : "Enter the amount you want to withdraw from your account."}
                            </p>
                        </div>

                        <button
                            type="button"
                            className="transaction-close-btn"
                            onClick={() => {
                                setActiveAction(null);
                                setAmount("");
                                setError("");
                                setSuccess("");
                            }}
                        >
                            ×
                        </button>
                    </div>

                    <form onSubmit={handleTransaction}>

                        <div className="transaction-input-group">
                            <label htmlFor="transactionAmount">
                                Amount (₹)
                            </label>

                            <input
                                id="transactionAmount"
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="Enter amount"
                                value={amount}
                                onChange={(e) => {
                                    setAmount(e.target.value);
                                    setError("");
                                    setSuccess("");
                                }}
                                disabled={loading}
                            />
                        </div>

                        {error && (
                            <p className="transaction-error">{String(error)}</p>
                        )}

                        {success && (
                            <p className="transaction-success">{success}</p>
                        )}

                        <button
                            type="submit"
                            className="transaction-submit-btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Processing..."
                                : activeAction === "deposit"
                                    ? "Confirm Deposit"
                                    : "Confirm Withdrawal"}
                        </button>

                    </form>

                </div>
            )}

        </section>
    );
}

export default Quickaction;
