import React, { useContext } from "react";
import { Navigate, Outlet } from "react-router";
import Navbar from "../components/Navbar";
import AuthFooter from "../components/AuthFooter";
import { Auth } from "../context/MyContext";

const AuthLayout = () => {
  let {loggedInUser} = useContext(Auth)

  if(loggedInUser){
    return <Navigate to={"/home"} replace/>
  }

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
