import { createContext, useState, useEffect, useContext } from "react";
import { Auth } from "./MyContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { loggedInUser } = useContext(Auth);
  const cartKey = loggedInUser ? `cart_${loggedInUser.email}` : null;
  console.log(cartKey);

  const [cart, setCart] = useState([]);
  const [loadedCartKey, setLoadedCartKey] = useState(null);

  useEffect(() => {
    if (!cartKey) {
      setCart([]);
      setLoadedCartKey(null);
      return;
    }

    const savedCart = localStorage.getItem(cartKey);

    setCart(savedCart ? JSON.parse(savedCart) : []);
    setLoadedCartKey(cartKey);
    setCartOpen(false);
  }, [cartKey]);

  useEffect(() => {
    if (cartKey && loadedCartKey === cartKey) {
      localStorage.setItem(cartKey, JSON.stringify(cart));
    }
  }, [cart, cartKey, loadedCartKey]);

  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      setCart((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart((prev) => [...prev, { ...product, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        totalQuantity,
        totalPrice,
        cartOpen,
        setCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
