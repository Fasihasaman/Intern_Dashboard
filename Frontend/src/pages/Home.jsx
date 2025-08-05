// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router";

const Home = () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <h1 className="text-4xl font-bold mb-6">Welcome to Intern Dashboard</h1>
            <p className="text-lg mb-4">Track your progress, referrals, and rewards.</p>

            <div className="space-x-4 ">
                {!isLoggedIn ? (
                    <>
                        <Link
                            to="/login"
                            className="px-6 py-2  text-white rounded "
                        >
                            Login
                        </Link>
                        <Link
                            to="/signup"
                            className="px-6 py-2  text-white rounded "
                        >
                            Signup
                        </Link>
                    </>
                ) : (
                    <Link
                        to="/dashboard"
                        className="px-6 py-2 bg-red-900 text-white rounded hover:bg-red-600"
                    >
                        Go to Dashboard
                    </Link>
                )}
            </div>
        </div>
    );
};

export default Home;
