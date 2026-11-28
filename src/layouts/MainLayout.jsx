import { useLayoutEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import Navbar from "../components/Navbar";
import Cart from "../pages/Cart";
import Footer from "../components/Footer";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const MainLayout = () => {
  const { cartOpen, setCartOpen } = useContext(CartContext);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-dvh bg-[#131415] text-white">
      <div inert={cartOpen} className="min-h-dvh flex flex-col gap-10">
        <div className="h-[38px] sm:h-[52px]  shrink-0">
          <Navbar setCartOpen={setCartOpen} />
        </div>

        <div className="flex-1 ">
          <Outlet />
        </div>

        <Footer />
      </div>

      <Cart cartOpen={cartOpen} setCartOpen={setCartOpen} />
    </div>
  );
};

export default MainLayout;
