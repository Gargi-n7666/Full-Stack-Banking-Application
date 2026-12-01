
import React, { useEffect, useState, useCallback } from "react";
import TransactionService from "../services/TransactionService";
import "../styles/RecentTransactions.css";

function RecentTransactions() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchTransactions = useCallback(async () => {
        try {
            setError("");

            const storedCustomer = sessionStorage.getItem("loggedInCustomer");

            if (!storedCustomer) {
                setTransactions([]);
                setError("Customer session not found. Please log in again.");
                return;
            }

            const customer = JSON.parse(storedCustomer);

            if (!customer.id) {
                setTransactions([]);
                setError("Invalid customer session. Please log in again.");
                return;
            }

            const response = await TransactionService.getTransactionHistory(
                customer.id
            );

            const data = response.data;

            console.log("Transaction API Response:", data);

            if (Array.isArray(data)) {
                setTransactions(data);
            } else if (Array.isArray(data?.data)) {
                setTransactions(data.data);
            } else if (Array.isArray(data?.transactions)) {
                setTransactions(data.transactions);
            } else if (Array.isArray(data?.tlist)) {
                setTransactions(data.tlist);
            } else {
                setTransactions([]);
                console.error(
                    "Unexpected transaction response format:",
                    data
                );
            }

        } catch (err) {
            console.error("Transaction History Error:", err);
            setTransactions([]);
            setError("Unable to load transactions.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTransactions();

        window.addEventListener(
            "banking-data-updated",
            fetchTransactions
        );

        return () => {
            window.removeEventListener(
                "banking-data-updated",
                fetchTransactions
            );
        };
    }, [fetchTransactions]);

    const formatDate = (date) => {
        if (!date) return "N/A";

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) return date;

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const formatAmount = (amount) => {
        return Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    return (
        <section className="recent-transactions">

            <div className="transactions-header">
                <div>
                    <h2>Recent Transactions</h2>
                    <p>Track your latest banking activities</p>
                </div>

                <button
                    type="button"
                    className="view-all-btn"
                >
                    View All
                </button>
            </div>

            <div className="transactions-table-wrapper">
                <table className="transactions-table">

                    <thead>
                        <tr>
                            <th>Transaction</th>
                            <th>Date</th>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>

                        {loading ? (
                            <tr>
                                <td colSpan="5" className="empty-transactions">
                                    Loading transactions...
                                </td>
                            </tr>

                        ) : error ? (
                            <tr>
                                <td colSpan="5" className="empty-transactions">
                                    {error}
                                </td>
                            </tr>

                        ) : transactions.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="empty-transactions">
                                    <div className="empty-transactions-content">
                                        <div className="empty-transactions-icon">
                                            <span>↔</span>
                                        </div>

                                        <h3>No Transactions Yet</h3>

                                        <p>
                                            Your recent banking activities will appear here.
                                        </p>
                                    </div>
                                </td>
                            </tr>

                        ) : (
                            transactions.map((transaction) => {
                                const isDeposit =
                                    transaction.traType?.toLowerCase() === "deposit";

                                return (
                                    <tr key={transaction.tid}>
                                        <td>
                                            {isDeposit
                                                ? "Money Deposited"
                                                : "Money Withdrawn"}
                                        </td>

                                        <td>
                                            {formatDate(transaction.traDate)}
                                        </td>

                                        <td>
                                            {transaction.traType}
                                        </td>

                                        <td className={
                                            isDeposit
                                                ? "deposit-amount"
                                                : "withdraw-amount"
                                        }>
                                            {isDeposit ? "+" : "-"}₹
                                            {formatAmount(transaction.traAmount)}
                                        </td>

                                        <td>
                                            <span className="transaction-status">
                                                Completed
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })
                        )}

                    </tbody>
                </table>
            </div>

        </section>
    );
}

export default RecentTransactions;
