import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProduct from "./components/FeatureProduct";
import ProductDetails from "./components/ProductDetails"; // ✅ import added
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";



function Home() {
  return <div className="p-6 text-center text-lg">Welcome to QuickCart 🛍️
        <Hero />
      <FeaturedProduct />
  </div>;
}

function Products() {
  return <div className="p-6 text-center text-lg">Products Page</div>;
}

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path ="/order-success" element = {<OrderSuccess />} />
      </Routes>
    </Router>
  );
}
