
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { gsap } from "gsap";

import "../styles/Register.css";
import API from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [customer, setCustomer] = useState({
        name: "",
        username: "",
        password: "",
        dob: "",
        contact: "",
        age: "",
        gender: "",
        accountType: "",
        balance: ""
    });

    const [loading, setLoading] = useState(false);

    const navbarRef = useRef(null);
    const cardRef = useRef(null);
    const footerRef = useRef(null);
    const welcomeRef = useRef(null);

    useEffect(() => {

        const ctx = gsap.context(() => {

            gsap.set(
                [navbarRef.current, cardRef.current, footerRef.current, welcomeRef.current],
                {
                    autoAlpha: 0,
                    y: 60
                }
            );

            const timeline = gsap.timeline({
                defaults: {
                    ease: "power3.out"
                }
            });

            timeline.to(welcomeRef.current, {
                autoAlpha: 1,
                y: 0,
                duration: 0.9
            });

            timeline.to(navbarRef.current, {
                autoAlpha: 1,
                y: 0,
                duration: 0.8
            }, "-=0.5");

            timeline.to(cardRef.current, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                rotateX: 0,
                duration: 1,
                ease: "power4.out"
            }, "-=0.3");

            timeline.to(footerRef.current, {
                autoAlpha: 1,
                y: 0,
                duration: 0.7
            }, "-=0.3");

        });

        return () => ctx.revert();

    }, []);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setCustomer((previousCustomer) => ({
            ...previousCustomer,
            [name]: value
        }));

    };

    const handleRegister = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const registrationData = {
                ...customer,
                contact: Number(customer.contact),
                age: Number(customer.age),
                balance: Number(customer.balance)
            };

            const response = await API.post(
                "/register",
                registrationData
            );

            console.log("Registration Successful:", response.data);

            const registeredCustomer = response.data;

            if (!registeredCustomer?.id) {
                throw new Error("Customer registration response is incomplete.");
            }

            const customerData = {
                id: registeredCustomer.id,
                name: registeredCustomer.name,
                accno: registeredCustomer.accno,
                dob: registeredCustomer.dob,
                contact: registeredCustomer.contact,
                age: registeredCustomer.age,
                gender: registeredCustomer.gender,
                accountType: registeredCustomer.accountType,
                balance: registeredCustomer.balance,
                username: registeredCustomer.username
            };

            sessionStorage.setItem(
                "loggedInCustomer",
                JSON.stringify(customerData)
            );

            navigate("/dashboard");

        } catch (error) {

            console.log("Registration Error:", error);

            if (error.response) {

                alert(
                    typeof error.response.data === "string"
                        ? error.response.data
                        : error.response.data?.message ||
                          "Registration failed. Please check your details."
                );

            } else {

                alert(
                    error.message ||
                    "Unable to connect to the server."
                );

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="register-page">

            <div className="register-landscape">

                <nav
                    className="register-navbar"
                    ref={navbarRef}
                >

                    <Link
                        to="/login"
                        className="register-brand"
                    >

                        <span className="register-brand-icon">
                            N
                        </span>

                        <span>NOVA BANK</span>

                    </Link>

                    <div className="register-nav-links">

                        <Link to="/login">
                            Home
                        </Link>

                        <a href="#services">
                            Services
                        </a>

                        <a href="#contact">
                            Contact
                        </a>

                        <Link to="/register">
                            Register
                        </Link>

                    </div>

                    <Link
                        to="/login"
                        className="register-nav-button"
                    >
                        Sign In ↗
                    </Link>

                </nav>

                <div className="register-content">

                    <div
                        className="register-welcome"
                        ref={welcomeRef}
                    >

                        <span className="register-eyebrow">
                            WELCOME TO NOVA
                        </span>

                        <h1>
                            Start Your
                            <br />
                            Financial
                            <br />
                            <span>Journey.</span>
                        </h1>

                        <p>
                            A smarter way to manage your money.
                            Build your future with confidence
                            and experience banking beyond boundaries.
                        </p>

                        <div className="welcome-line"></div>

                        <span className="welcome-caption">
                            YOUR TRUST. OUR PRIORITY.
                        </span>

                    </div>

                    <div
                        className="register-card"
                        ref={cardRef}
                    >

                        <div className="register-card-icon">
                            ✦
                        </div>

                        <h2>Create Account</h2>

                        <p className="register-subtitle">
                            Begin your journey with NOVA BANK.
                        </p>

                        <form onSubmit={handleRegister}>

                            <div className="register-grid">

                                <div className="register-field">

                                    <label htmlFor="name">
                                        Full Name
                                    </label>

                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={customer.name}
                                        onChange={handleChange}
                                        autoComplete="name"
                                        required
                                    />

                                </div>

                                <div className="register-field">

                                    <label htmlFor="username">
                                        Username
                                    </label>

                                    <input
                                        id="username"
                                        type="text"
                                        name="username"
                                        placeholder="Choose a username"
                                        value={customer.username}
                                        onChange={handleChange}
                                        autoComplete="username"
                                        required
                                    />

                                </div>

                                <div className="register-field">

                                    <label htmlFor="password">
                                        Password
                                    </label>

                                    <input
                                        id="password"
                                        type="password"
                                        name="password"
                                        placeholder="Create a password"
                                        value={customer.password}
                                        onChange={handleChange}
                                        autoComplete="new-password"
                                        required
                                    />

                                </div>

                                <div className="register-field">

                                    <label htmlFor="dob">
                                        Date of Birth
                                    </label>

                                    <input
                                        id="dob"
                                        type="date"
                                        name="dob"
                                        value={customer.dob}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="register-field">

                                    <label htmlFor="contact">
                                        Contact Number
                                    </label>

                                    <input
                                        id="contact"
                                        type="tel"
                                        name="contact"
                                        placeholder="Enter contact number"
                                        value={customer.contact}
                                        onChange={handleChange}
                                        autoComplete="tel"
                                        required
                                    />

                                </div>

                                <div className="register-field">

                                    <label htmlFor="age">
                                        Age
                                    </label>

                                    <input
                                        id="age"
                                        type="number"
                                        name="age"
                                        placeholder="Enter your age"
                                        value={customer.age}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="register-field">

                                    <label htmlFor="gender">
                                        Gender
                                    </label>

                                    <select
                                        id="gender"
                                        name="gender"
                                        value={customer.gender}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Select Gender
                                        </option>

                                        <option value="Male">
                                            Male
                                        </option>

                                        <option value="Female">
                                            Female
                                        </option>

                                        <option value="Other">
                                            Other
                                        </option>

                                    </select>

                                </div>

                                <div className="register-field">

                                    <label htmlFor="accountType">
                                        Account Type
                                    </label>

                                    <select
                                        id="accountType"
                                        name="accountType"
                                        value={customer.accountType}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Select Account Type
                                        </option>

                                        <option value="Savings">
                                            Savings
                                        </option>

                                        <option value="Current">
                                            Current
                                        </option>

                                    </select>

                                </div>

                                <div className="register-field">

                                    <label htmlFor="balance">
                                        Initial Balance
                                    </label>

                                    <input
                                        id="balance"
                                        type="number"
                                        name="balance"
                                        placeholder="Enter initial balance"
                                        min="0"
                                        step="0.01"
                                        value={customer.balance}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>

                            <button
                                type="submit"
                                className="register-submit"
                                disabled={loading}
                            >

                                {loading
                                    ? "Creating Account..."
                                    : "Create Account"
                                }

                            </button>

                        </form>

                        <div className="register-divider">
                            <span>SECURE BANKING EXPERIENCE</span>
                        </div>

                        <p className="register-login-text">

                            Already have an account?

                            <Link to="/login">
                                {" "}Sign In
                            </Link>

                        </p>

                    </div>

                </div>

                <footer
                    className="register-footer"
                    ref={footerRef}
                >

                    <span>© 2026 NOVA BANK</span>

                    <span>Banking made simpler.</span>

                </footer>

            </div>

        </div>

    );

}

export default Register;
