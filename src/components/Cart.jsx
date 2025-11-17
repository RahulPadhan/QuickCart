import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

// 🔹 Component to calculate *per-item* total price (line total)
// Receives: price in USD, quantity, exchange rate, formatCurrency function
function LineTotal({ priceUSD, qty, exchangeRate, formatCurrency }) {
  // Convert USD price → INR and multiply by quantity
  const lineINR = Number(priceUSD || 0) * Number(qty || 1) * Number(exchangeRate || 1);

  // Return formatted INR value like: ₹1,250.00
  return <span>{formatCurrency(lineINR)}</span>;
}

export default function Cart() {
  // 🔹 Extract everything we need from CartContext
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    getTotalPrice,
    formatCurrency,
    exchangeRate,
  } = useCart();

  // For redirecting user (View Product / Checkout)
  const navigate = useNavigate();

  // 🔹 If cart is empty → show empty UI
  if (!cart || cart.length === 0) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-3xl font-bold mb-4 text-rose-600">Your Cart is Empty 🛒</h2>

        {/* Link back to home */}
        <Link to="/" className="bg-rose-600 text-white px-6 py-3 rounded-lg">
          Continue Shopping
        </Link>
      </div>
    );
  }

  // 🔹 If cart has items → show main cart UI
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Shopping Cart</h2>

      {/* List of all cart items */}
      <div className="space-y-4">
        {cart.map((item) => {
          const qty = Number(item.quantity || 1); // fallback if quantity missing

          return (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-lg shadow-sm"
            >
              {/* LEFT SIDE → product image + title + individual price */}
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={item.image || "https://via.placeholder.com/96x96?text=No+Image"}
                  alt={item.title || "Product image"}
                  onError={(e) => {
                    // fallback image if broken
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "https://via.placeholder.com/96x96?text=No+Image";
                  }}
                  className="w-24 h-24 object-contain rounded"
                />

                <div>
                  {/* Product title */}
                  <h3 className="font-medium">{item.title}</h3>

                  {/* Individual price converted to INR */}
                  <p className="text-sm text-gray-600">
                    Price (each):{" "}
                    {formatCurrency(Number(item.price || 0) * Number(exchangeRate || 1))}
                  </p>
                </div>
              </div>

              {/* RIGHT SIDE → quantity controls + line total + remove/view */}
              <div className="mt-4 sm:mt-0 flex items-center gap-4">
                {/* 🔹 Quantity control section */}
                <div className="flex items-center border rounded">
                  {/* ↓ decrease quantity */}
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label={`Decrease quantity of ${item.title}`}
                    className="px-3 py-1"
                  >
                    -
                  </button>

                  {/* Quantity display */}
                  <div className="px-4">{qty}</div>

                  {/* ↑ increase quantity */}
                  <button
                    onClick={() => increaseQuantity(item.id)}
                    aria-label={`Increase quantity of ${item.title}`}
                    className="px-3 py-1"
                  >
                    +
                  </button>
                </div>

                {/* RIGHT SIDE DETAILS → totals + buttons */}
                <div className="text-right">
                  {/* Line total (price × qty) */}
                  <div className="text-sm text-gray-700">
                    <span className="block">Line total:</span>
                    <LineTotal
                      priceUSD={item.price}
                      qty={qty}
                      exchangeRate={exchangeRate}
                      formatCurrency={formatCurrency}
                    />
                  </div>

                  {/* Buttons: Remove / View Product */}
                  <div className="mt-2 flex gap-2 justify-end">
                    {/* Remove selected item */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Remove
                    </button>

                    {/* View detailed product page */}
                    <button
                      onClick={() => navigate(`/product/${item.id}`)}
                      className="bg-gray-200 px-3 py-1 rounded"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* TOTAL section after list */}
      <div className="mt-8 p-4 rounded-lg bg-rose-50 flex flex-col sm:flex-row items-center justify-between">
        <div>
          {/* 🔹 Cart total calculated inside CartContext */}
          <h3 className="text-xl font-semibold">Total: {formatCurrency(getTotalPrice)}</h3>
          <p className="text-sm text-gray-600">Inclusive of conversion at current app rate</p>
        </div>

        {/* Checkout button */}
        <div className="mt-4 sm:mt-0 flex gap-3">
          <Link to="/checkout" className="bg-green-600 text-white px-6 py-2 rounded">
            Proceed to Checkout
          </Link>

          {/* Quick "Clear Cart" dev button (optional) */}
          <button
            onClick={() => {
              if (window.confirm("Clear the cart?")) {
                // Just refresh page for now OR call clearCart() from context
                window.location.reload();
              }
            }}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            Clear (dev)
          </button>
        </div>
      </div>
    </div>
  );
}
