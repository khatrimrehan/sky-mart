import { Link } from "react-router";
import {
  ShoppingBag,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  Headphones,
} from "lucide-react";

const Footer = () => {
  const links = [
    { name: "Home", path: "/home" },
    { name: "Shop", path: "/products" },
    { name: "About us", path: "/about" },
  ];

  return (
    <footer className="bg-[#101112] text-white border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-12 lg:pt-16">
        {/* Main Footer */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 pb-12">
          {/* Brand Section */}
          <div className="col-span-2">
            <Link to="/home" className="inline-flex items-center gap-3">
              <ShoppingBag size={28} className="text-blue-100" />

              <h2 className="text-xl lg:text-2xl font-semibold tracking-tight">
                SKYMART
              </h2>
            </Link>

            <p className="text-2xl lg:text-3xl font-light mt-5">
              Shop the future.
              <span className="block italic text-gray-400">Today.</span>
            </p>

            <p className="text-sm lg:text-base text-gray-400 leading-relaxed mt-4 max-w-sm">
              Discover quality products, seamless shopping, and a better way to
              find everything you love.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs lg:text-sm tracking-widest text-gray-500 font-medium">
              EXPLORE
            </h3>

            <div className="flex flex-col items-start gap-4 mt-5">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="group flex items-center gap-2 text-sm lg:text-base text-gray-300 hover:text-white transition"
                >
                  {link.name}

                  <ArrowUpRight
                    size={15}
                    className="opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 transition-all"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Shopping Benefits */}
          <div>
            <h3 className="text-xs lg:text-sm tracking-widest text-gray-500 font-medium">
              WHY SKYMART
            </h3>

            <div className="flex flex-col gap-5 mt-5">
              <div className="flex items-center gap-3">
                <ShieldCheck size={19} className="text-blue-100" />

                <span className="text-sm lg:text-base text-gray-300">
                  Secure Shopping
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Truck size={19} className="text-blue-100" />

                <span className="text-sm lg:text-base text-gray-300">
                  Fast Delivery
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Headphones size={19} className="text-blue-100" />

                <span className="text-sm lg:text-base text-gray-300">
                  Customer Support
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 py-6 flex flex-col flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xs lg:text-sm text-gray-500">
              © {new Date().getFullYear()} SkyMart. All rights reserved.
            </p>

            <div className="flex items-center gap-2">
              <p className="text-xs lg:text-sm text-gray-400">
                Built with 🤍 By Rehan Khatri.
              </p>
            </div>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 text-sm lg:text-sm text-gray-400 hover:text-white transition cursor-pointer"
          >
            Back to top
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
