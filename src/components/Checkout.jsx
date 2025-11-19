import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Checkout() {
  const { cart, getTotalPrice, formatCurrency, clearCart } = useCart();
  const navigate = useNavigate();

const handlePlaceOrder = async () => {

  if (!cart || cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
  const loadingId = toast.loading("Processing order...");

  await new Promise(r => setTimeout(r, 800));

  clearCart();

  toast.success("Order placed successfully 🎉", { id: loadingId });

  navigate("/order-success");
};

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-2">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between">
                <div>{item.title}</div>
                <div>{formatCurrency(item.price * item.quantity * (1 /* or exchangeRate if needed */))}</div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h3>Total: {formatCurrency(getTotalPrice)}</h3>
            <button
              onClick={handlePlaceOrder}
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
            >
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}
