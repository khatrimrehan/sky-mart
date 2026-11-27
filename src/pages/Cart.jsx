import { useEffect } from "react";
import { ShoppingBag, PackageOpen, X, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";

const Cart = ({ cartOpen, setCartOpen }) => {
  const navigate = useNavigate();

  // Disable background scrolling
  useEffect(() => {
    if (!cartOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [cartOpen]);

  return (
    <div
      className={`fixed inset-0 z-[100] ${
        cartOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >

      {/* Background Overlay */}
      <div
        onClick={() => setCartOpen(false)}
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          cartOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Cart Drawer */}
      <div
        role="dialog"
        aria-modal={cartOpen}
        aria-label="Shopping cart"
        inert={!cartOpen}
        className={`absolute top-0 right-0 h-dvh w-full sm:max-w-[420px] bg-[#1b1c1c] text-white border-l border-white/10 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        {/* Cart Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <ShoppingBag size={22} className="text-blue-100" />

            <h2 className="text-lg lg:text-xl font-medium">
              Cart
            </h2>

            <span className="bg-[#303132] text-gray-300 px-2.5 py-1 rounded-full text-xs">
              0
            </span>
          </div>

          <button
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="text-gray-400 hover:text-white hover:bg-white/10 rounded-lg p-2 transition cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Empty Cart */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">

          <div className="bg-[#292b2d] border border-white/10 rounded-2xl p-5">
            <PackageOpen
              size={38}
              strokeWidth={1.5}
              className="text-gray-400"
            />
          </div>

          <h3 className="text-lg lg:text-xl font-medium mt-6">
            Your cart is empty
          </h3>

          <p className="text-gray-400 text-sm lg:text-base mt-2">
            Find something you love.
          </p>

          <button
            onClick={() => {
              setCartOpen(false);
              navigate("/products");
            }}
            className="flex items-center justify-center gap-2 bg-white text-black text-sm lg:text-base font-medium rounded-lg px-6 py-3 mt-6 hover:bg-gray-200 active:scale-95 transition cursor-pointer"
          >
            Browse products
            <ArrowRight size={18} />
          </button>

        </div>

      </div>
    </div>
  );
};

export default Cart;