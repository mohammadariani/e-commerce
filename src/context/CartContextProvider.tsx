import { useState, useEffect, type ReactNode } from "react";
import { CartContext } from "./cartContext";
import toast from "react-hot-toast";
interface CartProviderProps {
  children: ReactNode;
}
type CartItem = {
  _id: string;
  name: string;
  price: number;
  image: string;
  orderedQuantity: number;
};
const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product) => {
    const exists = cart.find((item) => item._id === product._id);
    if (exists) {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item._id === product._id
            ? { ...item, orderedQuantity: item.orderedQuantity + 1 }
            : item
        )
      );
      toast.success("به سبد خرید اضافه شد");
    } else {
      setCart((prevCart) => [...prevCart, { ...product, orderedQuantity: 1 }]);
    }
  };

  const removeFromCart = (id: string | number) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => setCart([]);

  useEffect(() => {
    localStorage.setItem("cartContext", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const saved = localStorage.getItem("cartContext");
    if (saved) {
      setCart(JSON.parse(saved));
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
