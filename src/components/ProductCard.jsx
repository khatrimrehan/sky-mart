import { ShoppingCart, Star, Minus, Plus } from "lucide-react";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "sonner";

const ProductCard = ({ product }) => {
  const { cart, addToCart, increaseQuantity, decreaseQuantity } =
    useContext(CartContext);

  const cartItem = cart.find((item) => item.id === product.id);

  let navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/products/${product.id}`)}
      className="group min-w-0 h-full flex flex-col bg-[#1b1c1c] border border-white/10 rounded-xl overflow-hidden hover:border-white/25 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Product Image */}
      <div className="relative aspect-square bg-white/8 flex items-center justify-center p-5 lg:p-7 overflow-hidden">
        <span className="absolute top-2 left-2 lg:top-3 lg:left-3 z-10 bg-[#131415]/75 backdrop-blur-md text-white rounded-full px-2.5 py-1 text-[10px] lg:text-xs">
          {product.category}
        </span>

        <img
          src={product.thumbnail}
          alt={product.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/placeholder.png";
          }}
          loading="lazy"
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Product Details */}
      <div className="p-3 lg:p-4 flex flex-col flex-1">
        {/* Category */}
        <p className="text-[10px] lg:text-xs text-gray-500 tracking-widest uppercase truncate">
          {product.category}
        </p>

        {/* Product Title */}
        <h2 className="text-sm lg:text-xl font-bold text-gray-200 mt-2 line-clamp-2 min-h-10 lg:min-h-14">
          {product.title}
        </h2>

        {/* Ratings */}
        <div className="flex flex-wrap items-center gap-1.5 mt-3">
          <div className="flex items-center gap-0.5 text-[#DFC9A5]">
            <Star size={13} fill="currentColor" />
            <Star size={13} fill="currentColor" />
            <Star size={13} fill="currentColor" />
            <Star size={13} fill="currentColor" />
            <Star size={13} className="text-gray-600" />
          </div>

          <span className="text-[10px] lg:text-xs text-gray-500">
            ( {product.rating})
          </span>
        </div>

        {/* Price and Add Button */}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
            <h3 className="text-base lg:text-xl font-semibold text-blue-100 whitespace-nowrap">
              $ {product.price}
            </h3>

            {cartItem ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="cart-button-animation flex items-center gap-2 bg-[#131415] border border-white/10 rounded-lg"
              >
                <button
                  onClick={() => decreaseQuantity(product.id)}
                  className="p-2 hover:bg-white/10 rounded-l-lg transition cursor-pointer"
                >
                  <Minus size={14} />
                </button>

                <span
                  key={cartItem.quantity}
                  className="cart-button-animation text-sm min-w-4 text-center"
                >
                  {cartItem.quantity}
                </span>

                <button
                  onClick={() => increaseQuantity(product.id)}
                  className="p-2 hover:bg-white/10 rounded-r-lg transition cursor-pointer"
                >
                  <Plus size={14} />
                </button>
              </div>
            ) : (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                  toast.success("Product Added To Cart", {
                    duration: 1500,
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
                }}
                className="cart-button-animation flex items-center justify-center gap-1.5 bg-white text-black rounded-lg px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium hover:bg-blue-100 active:scale-95 transition cursor-pointer"
              >
                <ShoppingCart size={15} />
                Add
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
