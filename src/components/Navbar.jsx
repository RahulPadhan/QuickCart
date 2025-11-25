import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { cart } = useCart();
  const cartCount = cart.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );
  return (
    <nav className="bg-rose-800 text-white px-6 py-3 flex justify-between items-center shadow-md">
      {/* Logo / Brand Name */}
      <h1 className="text-2xl font-bold tracking-wide">QuickCart</h1>

      {/* Navigation Links */}
      <ul className="hidden md:flex space-x-6 text-lg">
        <li className="hover:text-rose-300 cursor-pointer">
            <Link to="/">Home</Link>

        </li>
        <li className="hover:text-rose-300 cursor-pointer"><Link to="/products">Products</Link></li>
        <li className="hover:text-rose-300 cursor-pointer"><Link to="/about">About</Link></li>
        <li className="hover:text-rose-300 cursor-pointer"><Link to="/contact">Contact</Link> </li>
      </ul>

      {/* Cart Button */}
      <button className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition">
        <Link to="/cart">🛒 Cart ({cartCount})</Link>
      </button>
    </nav>
  );
}

export default Navbar;
