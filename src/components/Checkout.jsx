import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  // Access cart items and total price from the context
  const { cart, getTotalPrice, clearCart } = useContext(CartContext);

  // Function to handle order placement (just a dummy alert for now)
  const handlePlaceOrder = () => {
    alert("🎉 Order placed successfully!");
    clearCart(); // clear the cart after placing order
  };

  // If the cart is empty, show this message
  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-700">
        <h2 className="text-2xl font-semibold mb-4">🛒 Your cart is empty</h2>
        <p>Go back and add some products to checkout.</p>
      </div>
    );
  }

  return (
    <section className="max-w-3xl mx-auto my-12 bg-white shadow-md rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Checkout</h2>

      {/* Order Summary Section */}
      <div className="border-b pb-4 mb-6">
        <h3 className="text-xl font-semibold mb-3">Order Summary</h3>
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center mb-2 text-gray-700"
          >
            <p>{item.name}</p>
            <p>
              {item.quantity} × ₹{item.price} = ₹{item.quantity * item.price}
            </p>
          </div>
        ))}

        <div className="flex justify-between font-bold mt-4 text-lg">
          <p>Total:</p>
          <p>₹{getTotalPrice()}</p>
        </div>
      </div>

      {/* Dummy Address Section */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-3">Shipping Address</h3>
        <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border p-2 rounded-md focus:outline-blue-500"
            required
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="border p-2 rounded-md focus:outline-blue-500"
            required
          />
          <input
            type="text"
            placeholder="Address Line 1"
            className="border p-2 rounded-md focus:outline-blue-500 col-span-2"
            required
          />
          <input
            type="text"
            placeholder="City"
            className="border p-2 rounded-md focus:outline-blue-500"
            required
          />
          <input
            type="text"
            placeholder="Pincode"
            className="border p-2 rounded-md focus:outline-blue-500"
            required
          />
        </form>
      </div>

      {/* Place Order Button */}
      <button
        onClick={handlePlaceOrder}
        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Place Order 🚀
      </button>
    </section>
  );
}
