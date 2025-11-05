import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function FeatureProduct() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const [likedItems, setLikedItems] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const toggleLike = (id) => {
    setLikedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (!products.length) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center mb-8 text-rose-700">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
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
