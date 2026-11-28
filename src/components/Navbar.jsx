import { useState, useContext, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { CartContext } from "../context/CartContext";
import {
  ShoppingBag,
  ShoppingCart,
  LogOut,
  Menu,
  X,
  House,
  Info,
  ChevronRight,
  UserRound,
  ArrowUpRight,
  Lock,
} from "lucide-react";
import { Auth } from "../context/MyContext";

const Navbar = ({ authOnly = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { loggedInUser, setLoggedInUser } = useContext(Auth);
  const { setCartOpen, totalQuantity } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);
  const navLinks = [
    {
      name: "Home",
      path: "/home",
      icon: House,
      description: "Your personal dashboard",
    },
    {
      name: "Shop",
      path: "/products",
      icon: ShoppingBag,
      description: "Explore our collection",
    },
    {
      name: "About",
      path: "/about",
      icon: Info,
      description: "Get to know us",
    },
  ];

  const handleLogout = () => {
    setLoggedInUser(localStorage.removeItem("loggedInUser"));
    navigate("/", { replace: true });
  };

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-[#131415] text-white border-b border-white/10">
      <div className="max-w-[1280px]  mx-auto h-[72px] px-5 lg:px-10 flex items-center justify-between relative">
        {/* Logo - Always Visible */}
        <Link
          to={authOnly ? "/" : "/home"}
          className="flex w-full items-center gap-3"
        >
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <ShoppingBag size={26} className="text-blue-100" />

              <h1 className="text-base lg:text-xl font-semibold tracking-tight">
                SkyMart
              </h1>
            </div>
            {authOnly && (
              <div className="flex items-center gap-1 lg:gap-2 text-[8px] lg:text-[12px] text-white/30 tracking-wide">
                <Lock size="1em" />
                <p className="whitespace-nowrap">
                  256-BIT ENCRYPTED ARCHITECTURE
                </p>
              </div>
            )}
          </div>
        </Link>

        {!authOnly && (
          <>
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end
                  className={({ isActive }) =>
                    `relative py-2 text-sm lg:text-lg transition-colors ${
                      isActive
                        ? "text-white font-medium after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-gray-300"
                        : "text-gray-400 hover:text-white"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2 lg:gap-3">
              {/* User Profile */}
              <div className="hidden md:flex items-center gap-2 bg-[#262728] border border-white/10 rounded-full px-3 py-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-black flex items-center justify-center font-semibold text-sm">
                  {loggedInUser?.name?.charAt(0).toUpperCase()}
                </div>

                <span className="text-sm lg:text-base text-gray-300">
                  {loggedInUser?.name}
                </span>
              </div>

              {/* Cart */}
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="Shopping cart"
                className="relative flex items-center justify-center w-9 h-9 lg:w-11 lg:h-11 rounded-xl border border-white/10 bg-[#1b1c1c] hover:bg-[#303132] transition cursor-pointer"
              >
                <ShoppingCart size={19} />

                {totalQuantity > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4  flex items-center justify-center bg-blue-100 text-black text-[10px] lg:text-[11px] font-bold rounded-sm">
                    {totalQuantity}
                  </span>
                )}
              </button>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Log out"
                className="flex items-center justify-center w-9 h-9 lg:w-11 lg:h-11 rounded-xl border hover:border-red-700 border-white/10 bg-[#1b1c1c] text-gray-400 hover:text-red-700 hover:bg-red-200/80 transition cursor-pointer"
              >
                <LogOut size={19} />
              </button>

              {/* Hamburger Menu */}
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className="md:hidden flex items-center justify-center w-9 h-9 rounded-xl border border-white/10 bg-[#1b1c1c] hover:bg-[#303132] transition cursor-pointer"
              >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Mobile Dropdown */}
      {!authOnly && (
        <div
          className={`md:hidden fixed top-[72px] left-0 w-full h-[calc(100dvh-72px)] bg-[#131415] overflow-y-auto transition-all duration-300 ease-in-out ${
            menuOpen
              ? "translate-y-0 opacity-100 visible"
              : "-translate-y-5 opacity-0 invisible pointer-events-none"
          }`}
        >
          <div className="min-h-full flex flex-col">
            <div className="flex-1 flex flex-col px-5 py-6 border-t border-white/10">
              {/* User Profile */}
              <div className="flex items-center gap-3 bg-[#1b1c1c] border border-white/10 rounded-xl p-4">
                <div className="w-11 h-11 rounded-full bg-blue-100 text-black flex items-center justify-center text-lg font-medium shrink-0">
                  {loggedInUser?.name?.charAt(0).toUpperCase()}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-medium truncate">
                    {loggedInUser?.name}
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    Welcome to SkyMart
                  </p>
                </div>

                <UserRound size={20} className="text-gray-400" />
              </div>

              {/* Navigation Label */}
              <p className="text-[10px] tracking-[0.2em] text-gray-500 mt-7 mb-3 px-2">
                NAVIGATION
              </p>

              {/* Navigation Links */}
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    end
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-4 rounded-xl px-4 py-3.5 border transition-all duration-200 ${
                        isActive
                          ? "bg-[#262728] border-white/10 text-white"
                          : "border-transparent text-gray-400 hover:bg-[#1b1c1c]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div
                          className={`p-2.5 rounded-lg ${
                            isActive
                              ? "bg-blue-100/10 text-blue-100"
                              : "bg-[#262728] text-gray-400"
                          }`}
                        >
                          <link.icon size={20} strokeWidth={1.8} />
                        </div>

                        <div className="flex-1">
                          <h3 className="text-sm font-medium">{link.name}</h3>

                          <p className="text-xs text-gray-500 mt-1">
                            {link.description}
                          </p>
                        </div>

                        {isActive ? (
                          <span className="w-2 h-2 rounded-full bg-blue-100" />
                        ) : (
                          <ChevronRight size={17} className="text-gray-500" />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>

              {/* Bottom Branding */}
              <div className="mt-auto pt-8">
                <div className="flex items-center justify-between border-t border-white/10 pt-5 pb-4">
                  <div>
                    <p className="text-sm text-blue-100 font-medium">
                      Shop the future. Today.
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Your everyday marketplace.
                    </p>
                  </div>

                  <ArrowUpRight size={20} className="text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
