import { Toaster } from "sonner";
import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./routes/AppRoutes.jsx";
import { AuthProvider } from "./context/MyContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";


createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <CartProvider>
      <AppRoutes />
    <Toaster
      theme="dark"
      position="top-right"
      richColors
      closeButton
      duration={3000}
      toastOptions={{
        classNames: {
          title: "!text-lg !font-semibold",
          description: "!text-sm",
        },
      }}
    />
    </CartProvider>
  </AuthProvider>,
);
