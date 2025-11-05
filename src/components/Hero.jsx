import { Link } from "react-router-dom";
export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-rose-500 to-rose-500 text-white text-center py-20 px-4 rounded-lg shadow-md mt-6">
      <h1 className="text-4xl md:text-5xl font-bold mb-4" >
        <span className="text-yellow-400 text-shadow-lg">
        🪔  Diwali Sale is LIVE ✨ 
        </span>
      </h1>
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        Save up to 50% on Electronics & Clothing!
      </h1>
      <p className="text-lg md:text-xl mb-6">
        Shop the best deals and enjoy fast delivery across all products.
      </p>
     <Link to="/products"
     className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition inline-block"
    > Shop Now 🛍️ </Link>
    </section>
  );
}
