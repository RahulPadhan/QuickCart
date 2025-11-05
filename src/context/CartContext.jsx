import React, { createContext, useState, useContext } from "react";

// 1️⃣ Create the context object
// This object will hold our cart state and functions
export const CartContext = createContext();

/*
2️⃣ CartProvider component
We wrap our whole app (or part of the app) with this provider
so that any child component can access the cart state and functions.
*/
export function CartProvider({ children }) {
  // State to store cart items
  const [cart, setCart] = useState([]);

  // Add a product to the cart
  const addToCart = (product) => {
    // Check if product already exists in cart
    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      // If exists, increase quantity
      setCart((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      // If not, add new product with quantity 1
      setCart((prev) => [...prev, { ...product, quantity: 1 }]);
    }
  };

  // Remove a product completely from the cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Clear the entire cart
  const clearCart = () => setCart([]);

  // Get total number of items in the cart
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Calculate total price of the cart
  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  /*
  3️⃣ CartContext.Provider
  This component provides the state and functions to all children components.
  Any component wrapped inside CartProvider can use `useContext(CartContext)` to access these.
  */
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        cartCount,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// 4️⃣ Custom hook for easy access in any component
export const useCart = () => useContext(CartContext);
