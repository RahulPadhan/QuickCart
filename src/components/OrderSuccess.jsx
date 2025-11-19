// src/components/OrderSuccess.jsx
import React, { useMemo } from "react";
import { Link } from "react-router-dom";

/**
 * OrderSuccess page:
 * - Shows a success message after checkout
 * - Displays a fake order ID (for UI only)
 * - Provides navigation back to Home or Cart
 */
export default function OrderSuccess() {
  // generate a fake 6-digit order id (only once)
  const orderId = useMemo(
    () => Math.floor(100000 + Math.random() * 900000),
    []
  );

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white shadow-md rounded-xl p-6 text-center">
        <h1 className="text-2xl font-bold text-green-600 mb-2">
          🎉 Order Placed Successfully!
        </h1>

        <p className="text-gray-700 mb-4">
          Thank you for shopping with{" "}
          <span className="font-semibold">QuickCart</span>.
        </p>

        <div className="bg-gray-50 border rounded-lg p-3 mb-6">
          <p className="text-sm text-gray-500">Your Order ID</p>
          <p className="font-mono text-lg font-semibold">{orderId}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="bg-rose-600 text-white px-5 py-2 rounded-md hover:bg-rose-700 transition"
          >
            Continue Shopping
          </Link>

          <Link
            to="/cart"
            className="border border-gray-300 px-5 py-2 rounded-md hover:bg-gray-100 transition"
          >
            Go to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
