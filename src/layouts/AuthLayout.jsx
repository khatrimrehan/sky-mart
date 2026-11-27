import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import AuthFooter from "../components/AuthFooter";

const AuthLayout = () => {
  return (
    <div className="min-h-dvh flex flex-col bg-[#131415]">
      <Navbar authOnly={true} />

      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <AuthFooter />
    </div>
  );
};

export default AuthLayout;
