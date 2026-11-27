import React, { useContext } from "react";
import { Outlet, Navigate } from "react-router";
import { Auth } from "../context/MyContext";
import Navbar from "../components/Navbar";

const ProtectedRoute = () => {
  const { loggedInUser } = useContext(Auth);

  return loggedInUser ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
