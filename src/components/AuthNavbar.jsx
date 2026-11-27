import { ShoppingBag } from "lucide-react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#1B1D1D] border-b border-gray-500 items-center flex px-6 lg:px-12 py-5">
      <div className="inline-flex items-center gap-2">
        <ShoppingBag size={24} className="text-white" />

        <h1 className="text-lg lg:text-xl text-gray-300 font-small lg:font-bold tracking-widest">
          SkyMart
        </h1>
      </div>
    </nav>
  );
};

export default Navbar;