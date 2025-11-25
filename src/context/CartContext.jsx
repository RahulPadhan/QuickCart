import toast from "react-hot-toast";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

// Create a context → this will hold the cart data & actions globally
const CartContext = createContext();

// localStorage key to save cart
const STORAGE_KEY = "quickcart_cart";

// Default USD → INR conversion rate (85 INR for 1 USD)
const DEFAULT_EXCHANGE_RATE = 85;

// Custom hook for easy usage inside components
export function useCart() {
  return useContext(CartContext);
}

// The provider component that wraps the whole app (in main.jsx)
export function CartProvider({ children }) {
  /**
   * ============================================
   * 1) CART STATE (with localStorage persistence)
   * ============================================
   */

  // Load cart from localStorage on first render
  // Using a function inside useState ensures it's run only ONCE (lazy initialization)
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : []; // fallback if nothing saved
    } catch (error) {
      console.error("Failed to read cart from localStorage:", error);
      return [];
    }
  });

  // Exchange rate for currency conversion
  const [exchangeRate] = useState(DEFAULT_EXCHANGE_RATE);

  // Save cart to localStorage on any change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  /**
   * ============================================
   * 2) FORMAT CURRENCY (INR formatting helper)
   * ============================================
   */
  const formatCurrency = (amountInINR) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amountInINR);
  };

  /**
   * ============================================
   * 3) ADD TO CART
   * - If product exists → increase quantity
   * - If new product → add with quantity
   * ============================================
   */
  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      // Find product already in cart (by id)
      toast.success(`Added ${qty} × ${product.title}`);

      const idx = prev.findIndex(
        (item) => String(item.id) === String(product.id)
      );

      // If product already exists → update quantity
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = {
          ...copy[idx],
          quantity: Number(copy[idx].quantity || 1) + Number(qty),
        };
        return copy;
      }

      // Normalize product so all items have consistent structure
      const normalized = {
        id: product.id,
        title: product.title || product.name || "Product",
        price: Number(product.price || 0), // assuming USD price
        image: product.image || product.thumbnail || "",
        quantity: Number(qty),
      };

      // Push new product to cart
      return [...prev, normalized];
    });
  };

  /**
   * ============================================
   * 4) REMOVE ITEM FROM CART
   * ============================================
   */
const removeFromCart = (id) => {
  setCart(prev => {
    const removed = prev.find(item => item.id === id);
    if (removed) toast(`Removed ${removed.title}`, { icon: "🗑️" });

    return prev.filter(item => item.id !== id);
  });
};


  /**
   * ============================================
   * 5) CLEAR CART
   * ============================================
   */
  const clearCart = () => {
    setCart([]);
  };

  /**
   * ============================================
   * 6) INCREASE / DECREASE QUANTITY
   * ============================================
   */

  // Increase quantity by 1
  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantity: Number(item.quantity || 1) + 1 }
          : item
      )
    );
  };

  // Decrease quantity
const decreaseQuantity = (id) => {
  setCart((prev) => {
    return prev
      .map((item) => {
        // if it's not the same item, return as is
        if (String(item.id) !== String(id)) return item;

        // 🔽 decrease quantity by 1 (no Math.max here)
        const newQty = Number(item.quantity || 1) - 1;
        return { ...item, quantity: newQty };
      })
      .filter((item) => {
        // 🔥 if quantity <= 0, remove the item and show toast
        if (item.quantity <= 0) {
          toast(`Removed ${item.title}`, { icon: "🗑️" });
          return false; // remove from cart array
        }
        return true; // keep in cart
      });
  });
};

  /**
   * ============================================
   * 7) TOTAL PRICE (computed with useMemo)
   * - Converts USD → INR using exchangeRate
   * - Adds up (price * qty) of all items
   * ============================================
   */
  const getTotalPrice = useMemo(() => {
    return cart.reduce((sum, item) => {
      const priceUSD = Number(item.price || 0);
      const qty = Number(item.quantity || 1);
      const lineINR = priceUSD * exchangeRate * qty; // convert
      return sum + lineINR;
    }, 0);
  }, [cart, exchangeRate]); // recompute only when these change

  /**
   * ============================================
   * 8) EXPORT EVERYTHING THROUGH CONTEXT
   * ============================================
   *
   * Any component using useCart() can access:
   * - cart
   * - addToCart, removeFromCart, clearCart
   * - increaseQuantity, decreaseQuantity
   * - getTotalPrice
   * - formatCurrency
   * - exchangeRate
   */
  const value = {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
    getTotalPrice,
    formatCurrency,
    exchangeRate,
  };

  // Wrap the entire app and provide the value object above
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
