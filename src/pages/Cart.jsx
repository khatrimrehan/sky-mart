import { useEffect } from "react";
import {
  ShoppingBag,
  PackageOpen,
  X,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
} from "lucide-react";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "sonner";

const Cart = ({ cartOpen, setCartOpen }) => {
  const navigate = useNavigate();

  const {
    cart,
    setCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalQuantity,
    totalPrice,
  } = useContext(CartContext);

  console.log(cart);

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

            <h2 className="text-lg lg:text-xl font-medium">Cart</h2>

            <span className="bg-[#303132] text-gray-300 px-2.5 py-1 rounded-full text-xs">
              {totalQuantity}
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

        {/* Cart Body */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6">
            {/* Empty Cart */}
            <div className="flex-1 flex flex-col items-center justify-center">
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
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 bg-[#262728] border border-white/10 rounded-xl p-3 mb-3"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 shrink-0 bg-white/5 rounded-lg p-2">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 uppercase">
                      {item.category}
                    </p>

                    <h2 className="text-sm lg:text-base font-medium mt-1 truncate">
                      {item.title}
                    </h2>

                    <p className="text-blue-100 mt-1 text-sm">${item.price}</p>

                    {/* Quantity Buttons */}
                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="p-2 bg-[#1b1c1c] rounded-md cursor-pointer"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="text-sm">{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="p-2 bg-[#1b1c1c] rounded-md cursor-pointer"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="self-start text-gray-500 hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 p-5 shrink-0">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Subtotal</span>

                <span className="text-xl font-medium text-blue-100">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Shipping calculated at checkout.
              </p>

              <button
                onClick={() => {
                  setCart([]);

                  toast.success("Coming Soon!", {
                    description: "Checkout functionality is not available yet.",
                    position: "top-left",
                    richColors: false,
                    style: {
                      background: "#192129",
                      color: "#ACB9C8",
                      border: "1px solid #354555",
                    },
                    classNames: {
                      title: "!text-lg !font-semibold",
                      description: "!text-sm !text-[#8192A5]",
                    },
                  });

                  setCartOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 bg-white text-black rounded-lg py-3.5 mt-5 font-medium hover:bg-blue-100 active:scale-95 transition cursor-pointer"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
