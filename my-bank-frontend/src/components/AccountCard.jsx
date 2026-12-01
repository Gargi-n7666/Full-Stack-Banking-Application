
import React, { useEffect, useState } from "react";
import CustomerService from "../services/CustomerService";
import "../styles/AccountCard.css";

function AccountCard() {

    const [customer, setCustomer] = useState({
        name: "",
        accno: "",
        accountType: "",
        contact: ""
    });

    useEffect(() => {

        const storedCustomer = JSON.parse(
            sessionStorage.getItem("loggedInCustomer") || "{}"
        );

        if (!storedCustomer.id) {
            return;
        }

        CustomerService.getCustomerProfile(storedCustomer.id)
            .then((response) => {
                setCustomer(response.data);
            })
            .catch((error) => {
                console.error("Failed to fetch account details:", error);
            });

    }, []);

    const formattedAccountNumber = customer.accno
        ? String(customer.accno).replace(/\B(?=(\d{4})+(?!\d))/g, " ")
        : "Not Available";

    return (
        <section className="account-card">

            <div className="account-card-header">
                <div>
                    <p className="account-card-label">
                        YOUR BANK ACCOUNT
                    </p>

                    <h3>Account Overview</h3>
                </div>

                <div className="account-card-icon">
                    ◈
                </div>
            </div>

            <div className="account-details">

                <div className="account-detail-item">
                    <p>ACCOUNT HOLDER</p>
                    <h4>{customer.name || "Customer"}</h4>
                </div>

                <div className="account-detail-item">
                    <p>ACCOUNT NUMBER</p>
                    <h4>{formattedAccountNumber}</h4>
                </div>

                <div className="account-detail-item">
                    <p>ACCOUNT TYPE</p>
                    <h4>{customer.accountType || "Not Available"} Account</h4>
                </div>

                <div className="account-detail-item">
                    <p>CONTACT NUMBER</p>
                    <h4>{customer.contact || "Not Available"}</h4>
                </div>

                <div className="account-detail-item">
                    <p>ACCOUNT STATUS</p>
                    <h4 className="account-active">
                        <span></span> Active
                    </h4>
                </div>

            </div>

        </section>
    );
}

export default AccountCard;
