import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        setProducts(data.products); // DummyJSON stores products inside 'data.products'
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="text-center mt-20">Loading products...</p>;

  if (!products || products.length === 0)
    return <p className="text-center mt-20">No products found.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p) => (
        <Link
          to={`/product/${p.id}`}
          key={p.id}
          className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
        >
          <img
            src={p.images[0]} // DummyJSON provides an array of images
            alt={p.title}
            className="w-full h-64 object-contain bg-gray-100 p-4"
          />
          <div className="p-4">
            <h2 className="text-lg font-semibold h-12 overflow-hidden">{p.title}</h2>
            <p className="text-orange-500 font-bold mt-2">${p.price}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
