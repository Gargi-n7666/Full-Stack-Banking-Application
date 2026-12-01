
import React, { useCallback, useEffect, useState } from "react";
import CustomerService from "../services/CustomerService";
import "../styles/BalanceCard.css";

function BalanceCard() {
    const [customer, setCustomer] = useState({
        name: "Customer",
        accno: "",
        balance: 0
    });

    const fetchCustomerProfile = useCallback(async () => {
        const storedCustomer = JSON.parse(
            sessionStorage.getItem("loggedInCustomer") || "{}"
        );

        if (!storedCustomer.id) {
            return;
        }

        try {
            const response = await CustomerService.getCustomerProfile(
                storedCustomer.id
            );

            setCustomer(response.data);
        } catch (error) {
            console.error("Failed to fetch balance:", error);
        }
    }, []);

    useEffect(() => {
        fetchCustomerProfile();

        window.addEventListener(
            "banking-data-updated",
            fetchCustomerProfile
        );

        return () => {
            window.removeEventListener(
                "banking-data-updated",
                fetchCustomerProfile
            );
        };
    }, [fetchCustomerProfile]);

    const formattedBalance = Number(customer.balance || 0)
        .toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    const formattedAccountNumber = customer.accno
        ? String(customer.accno).replace(/\B(?=(\d{4})+(?!\d))/g, " ")
        : "Not Available";

    return (
        <section className="balance-card">
            <div className="balance-card-top">
                <div>
                    <p className="balance-label">
                        TOTAL AVAILABLE BALANCE
                    </p>

                    <h2>₹ {formattedBalance}</h2>
                </div>

                <div className="balance-icon">
                    ₹
                </div>
            </div>

            <div className="balance-card-bottom">
                <div>
                    <p>ACCOUNT HOLDER</p>
                    <h4>{customer.name || "Customer"}</h4>
                </div>

                <div>
                    <p>ACCOUNT NUMBER</p>
                    <h4>{formattedAccountNumber}</h4>
                </div>

                <div className="balance-status">
                    <span></span>
                    Active
                </div>
            </div>
        </section>
    );
}

export default BalanceCard;
