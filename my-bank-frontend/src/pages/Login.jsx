
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { gsap } from "gsap";

import "../styles/Login.css";
import API from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const introRef = useRef(null);
    const introTextRef = useRef(null);
    const introSubtitleRef = useRef(null);
    const landscapeRef = useRef(null);
    const navbarRef = useRef(null);
    const cardRef = useRef(null);
    const footerRef = useRef(null);

    const introMessage = "BANKING BEYOND BOUNDARIES";

    useEffect(() => {

        const ctx = gsap.context(() => {

            const letters = introTextRef.current.querySelectorAll(
                ".intro-letter"
            );

            const timeline = gsap.timeline({
                defaults: {
                    ease: "power3.out"
                }
            });

            gsap.set(landscapeRef.current, {
                clipPath: "inset(100% 0% 0% 0%)"
            });

            gsap.set(
                [navbarRef.current, footerRef.current],
                {
                    autoAlpha: 0,
                    y: 40
                }
            );

            gsap.set(cardRef.current, {
                autoAlpha: 0,
                y: 150,
                scale: 0.9,
                rotateX: 12,
                transformPerspective: 1000
            });

            gsap.set(letters, {
                opacity: 0,
                y: 120,
                z: -200,
                rotateX: -100,
                rotateY: 35,
                transformPerspective: 1000,
                transformOrigin: "50% 50% -50px"
            });

            gsap.set(introSubtitleRef.current, {
                opacity: 0,
                y: 30
            });

            timeline.to(letters, {
                opacity: 1,
                y: 0,
                z: 0,
                rotateX: 0,
                rotateY: 0,
                duration: 1.1,
                stagger: {
                    each: 0.045,
                    from: "start"
                },
                ease: "back.out(1.5)"
            });

            timeline.to(introSubtitleRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.35");

            timeline.to({}, {
                duration: 0.8
            });

            timeline.to(letters, {
                opacity: 0,
                y: -80,
                z: 100,
                rotateX: 70,
                rotateY: -20,
                duration: 0.65,
                stagger: {
                    each: 0.015,
                    from: "end"
                },
                ease: "power2.in"
            });

            timeline.to(introSubtitleRef.current, {
                opacity: 0,
                y: -30,
                duration: 0.35
            }, "<");

            timeline.to(introRef.current, {
                autoAlpha: 0,
                duration: 0.65,
                ease: "power2.inOut"
            }, "-=0.1");

            timeline.to(landscapeRef.current, {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.7,
                ease: "power3.inOut"
            }, "-=0.1");

            timeline.to(navbarRef.current, {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out"
            });

            timeline.to(cardRef.current, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                rotateX: 0,
                duration: 1.1,
                ease: "power4.out"
            }, "-=0.3");

            timeline.to(footerRef.current, {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                ease: "power2.out"
            }, "-=0.3");

        });

        return () => ctx.revert();

    }, []);

    const handleLogin = async (e) => {

        e.preventDefault();

        if (!username.trim() || !password.trim()) {
            alert("Please enter your username and password.");
            return;
        }

        setLoading(true);

        try {

            const response = await API.post("/login", {
                username: username.trim(),
                password: password
            });

            const customer = response.data;

            const customerData = {
                id: customer.id,
                name: customer.name,
                accno: customer.accno,
                dob: customer.dob,
                contact: customer.contact,
                age: customer.age,
                gender: customer.gender,
                accountType: customer.accountType,
                balance: customer.balance,
                username: customer.username
            };

            sessionStorage.setItem(
                "loggedInCustomer",
                JSON.stringify(customerData)
            );

            setPassword("");

            navigate("/dashboard");

        } catch (error) {

            console.log("Login Error:", error);

            if (error.response) {

                alert(
                    error.response.data?.message ||
                    "Invalid username or password."
                );

            } else {

                alert("Unable to connect to the server.");

            }

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="login-page">

            <div
                className="login-intro"
                ref={introRef}
            >

                <div className="intro-line"></div>

                <div className="intro-heading-wrapper">

                    <h1
                        ref={introTextRef}
                        aria-label={introMessage}
                    >

                        {introMessage.split("").map((letter, index) => (

                            <span
                                className="intro-letter"
                                key={index}
                                aria-hidden="true"
                            >
                                {letter === " " ? "\u00A0" : letter}
                            </span>

                        ))}

                    </h1>

                </div>

                <p ref={introSubtitleRef}>
                    A smarter way to manage your money.
                    A stronger foundation for your future.
                </p>

                <div className="intro-bottom">
                    <span>WELCOME TO NOVA BANK</span>
                    <span>EST. 2026</span>
                </div>

            </div>

            <div
                className="login-landscape"
                ref={landscapeRef}
            >

                <nav
                    className="login-navbar"
                    ref={navbarRef}
                >

                    <Link
                        to="/login"
                        className="brand-logo"
                    >

                        <span className="brand-icon">N</span>

                        <span>NOVA BANK</span>

                    </Link>

                    <div className="nav-links">

                        <Link to="/login">Home</Link>

                        <a href="#services">Services</a>

                        <a href="#contact">Contact</a>

                        <Link to="/register">Register</Link>

                    </div>

                    <Link
                        to="/register"
                        className="nav-register"
                    >
                        Open Account ↗
                    </Link>

                </nav>

                <div className="landscape-content">

                    <div
                        className="login-card"
                        ref={cardRef}
                    >

                        <div className="card-icon">✦</div>

                        <h1>Welcome Back</h1>

                        <p className="login-subtitle">
                            Your financial journey continues here.
                        </p>

                        <form onSubmit={handleLogin}>

                            <div className="input-group">

                                <label htmlFor="username">
                                    Username
                                </label>

                                <input
                                    id="username"
                                    type="text"
                                    placeholder="Enter your username"
                                    value={username}
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                    autoComplete="username"
                                    required
                                />

                            </div>

                            <div className="input-group">

                                <label htmlFor="password">
                                    Password
                                </label>

                                <input
                                    id="password"
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    autoComplete="current-password"
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className="login-button"
                                disabled={loading}
                            >

                                {loading ? "Signing In..." : "Sign In"}

                            </button>

                        </form>

                        <div className="login-divider">

                            <span>
                                SECURE BANKING EXPERIENCE
                            </span>

                        </div>

                        <p className="register-text">

                            Don't have an account?

                            <Link to="/register">
                                {" "}Create Account
                            </Link>

                        </p>

                    </div>

                </div>

                <footer
                    className="landscape-footer"
                    ref={footerRef}
                >

                    <span>© 2026 NOVA BANK</span>

                    <span>Banking made simpler.</span>

                </footer>

            </div>

        </div>

    );

}

export default Login;
