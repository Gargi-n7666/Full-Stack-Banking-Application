
import React from "react";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import WelcomeSection from "../components/WelcomeSection";
import BalanceCard from "../components/BalanceCard";
import AccountCard from "../components/AccountCard";
import QuickActions from "../components/Quickaction";
import RecentTransactions from "../components/RecentTransactions";
import "../styles/Dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard-layout">

            <Sidebar />

            <main className="dashboard-content">

                <TopNavbar />

                <div className="dashboard-body">

                    <WelcomeSection />

                    <BalanceCard />

                    <AccountCard />

                    <QuickActions />

                    <RecentTransactions />

                </div>

            </main>

        </div>
    );
}

export default Dashboard;
