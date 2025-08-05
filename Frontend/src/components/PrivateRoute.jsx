// src/components/PrivateRoute.jsx
import React from "react";
import { Navigate } from "react-router"; // Correct import

const PrivateRoute = ({ children }) => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const token = localStorage.getItem("token");

    return isLoggedIn && token ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
