import { useCart } from "../context/CartContext"; // ✅ Import the cart context to access cart data & actions
import { Link } from "react-router-dom"; // ✅ Import Link for internal navigation

// 🛒 Cart Component — Displays all added items, total price, and remove option
export default function Cart() {
  const { cart, removeFromCart } = useCart(); // Access cart items & remove function from context

  // 💰 Calculate total price (convert USD to INR approx by multiplying by 85)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * 85, 0);

  // 🧺 Case 1: If the cart is empty, show a friendly message
  if (cart.length === 0) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-3xl font-bold mb-4 text-rose-600">
          Your Cart is Empty 🛒
        </h2>
        {/* Button to go back to home page */}
        <Link
          to="/"
          className="bg-rose-600 text-white px-6 py-3 rounded-lg hover:bg-rose-700 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  // 🛍️ Case 2: When cart has items
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h2 className="text-4xl font-bold text-rose-700 mb-8 text-center">
        Your Shopping Cart 🛍️
      </h2>

      {/* 🧩 Loop through all cart items and show them */}
      <div className="grid gap-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center justify-between bg-white shadow-lg rounded-xl p-4 hover:shadow-xl transition"
          >
            {/* 📦 Product Info Section */}
            <div className="flex items-center gap-4 w-full sm:w-auto">
              {/* Product image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-24 h-24 object-contain rounded-lg bg-rose-100"
              />

              {/* Product title & price */}
              <div>
                <h3 className="font-semibold text-lg">{item.title}</h3>
                <p className="text-rose-600 font-bold">
                  ₹{(item.price * 85).toFixed(2)}
                </p>
              </div>
            </div>

            {/* ❌ Remove Button */}
            <button
              onClick={() => removeFromCart(item.id)} // removes this product from cart
              className="mt-4 sm:mt-0 bg-red-500 text-white py-2 px-5 rounded-lg hover:bg-red-600 transition"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* 💵 Total Price Section */}
      <div className="mt-10 text-center bg-rose-100 p-6 rounded-xl shadow-inner">
        <h3 className="text-2xl font-bold">
          Total: ₹{totalPrice.toFixed(2)}
        </h3>

        {/* 🟢 Checkout Button (future use for payment gateway or address form) */}
          <Link to="/checkout"
          className="mt-4 inline-block bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
          >Proceed to Checkout</Link>
      </div>
    </div>
  );
}
