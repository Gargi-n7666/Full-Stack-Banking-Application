
import React, { useEffect, useState } from "react";
import CustomerService from "../services/CustomerService";
import "../styles/WelcomeSection.css";

function WelcomeSection() {
    const [customerName, setCustomerName] = useState("Customer");

    useEffect(() => {
        const storedCustomer = JSON.parse(
            sessionStorage.getItem("loggedInCustomer") || "{}"
        );

        if (!storedCustomer.id) {
            return;
        }

        CustomerService.getCustomerProfile(storedCustomer.id)
            .then((response) => {
                setCustomerName(response.data.name || "Customer");
            })
            .catch((error) => {
                console.error("Failed to fetch customer profile:", error);
            });
    }, []);

    return (
        <section className="welcome-section">

            <div className="welcome-content">
                <p className="welcome-subtitle">
                    YOUR FINANCIAL OVERVIEW
                </p>

                <h1>
                    Welcome back, <span>{customerName}!</span>
                </h1>

                <p className="welcome-description">
                    Here's what's happening with your account today.
                    Manage your finances with confidence.
                </p>
            </div>

            <div className="welcome-date">
                <p>YOUR BANKING SPACE</p>
                <h3>NOVA BANK</h3>
            </div>

        </section>
    );
}

export default WelcomeSection;
