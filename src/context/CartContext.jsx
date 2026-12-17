import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);

function cartReducer(cart, action) {
  switch (action.type) {
    case "add":
      return cart.some((i) => i.id === action.product.id)
        ? cart.map((i) => (i.id === action.product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...cart, { ...action.product, qty: 1 }];
    case "quantity":
      return cart.map((i) => (i.id === action.id ? { ...i, qty: Math.max(1, i.qty + action.change) } : i));
    case "remove":
      return cart.filter((i) => i.id !== action.id);
    default:
      return cart;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
