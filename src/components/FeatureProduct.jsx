import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function FeatureProduct() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsloading] = useState(true);
  const [sortOrder, setSortOrder] = useState("none"); // sort option selected by user
  const [searchTerm, setSearchTerm] = useState(""); // searchTerm state to store text input value
// filter products based on search term
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
);
  const sortedProduct = [...filteredProducts].sort((a,b) =>{
    if(sortOrder === "lowToHigh"){
      return a.price - b.price
    }
    if(sortOrder === "highToLow"){
      return b.price - a.price
    }
    return 0; //"none" → no change
  })

  const { addToCart } = useCart();
  const [likedItems, setLikedItems] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
      setIsloading(false);
  }, []);

  const toggleLike = (id) => {
    setLikedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };
  if (isLoading) {
  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="animate-pulse bg-rose-100 shadow-md rounded-xl p-4"
        >
          <div className="h-48 w-full bg-gray-300 rounded mb-4"></div>
          <div className="h-4 bg-gray-300 rounded mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          <div className="h-10 bg-gray-300 rounded mt-4"></div>
        </div>
      ))}
    </div>
  );
}

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center mb-8 text-rose-700">
        Featured Products
      </h2>

      {/* 🔍 Search bar to filter products */}
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)} // update state on typing
          placeholder="Search products..."
          className="w-full sm:w-72 border border-gray-300 rounded-lg px-3 py-2 text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-rose-400"
        />
      {/* ⬇ Sort dropdown */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="w-full sm:w-56 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
        >
          <option value="none">Sort by: Default</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {sortedProduct.map((product) => (
          <div
            key={product.id}
            className="relative bg-rose-200 shadow-md rounded-xl p-4 hover:shadow-lg transition"
          >
            <button
              onClick={() => toggleLike(product.id)}
              className="absolute top-2 right-2 text-2xl"
            >
              {likedItems.includes(product.id) ? "❤️" : "🤍"}
            </button>

            <Link to={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.title}
                className="h-48 w-full object-contain mb-3"
              />
            </Link>
            <Link to={`/product/${product.id}`}>        
            <h2 className="font-semibold text-lg line-clamp-2  hover:text-rose-700">{product.title}</h2>
            </Link>
            <p className="text-rose-600 font-bold text-xl mt-3">
              ₹{(product.price * 85).toFixed(2)}
            </p>
            <button
              onClick={() => addToCart(product)}
              className="mt-3 bg-rose-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition w-full"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeatureProduct;
