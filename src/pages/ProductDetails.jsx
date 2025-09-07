// import React, { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";

// export default function ProductDetails() {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const res = await fetch(`https://dummyjson.com/products/${id}`);
//         const data = await res.json();
//         setProduct(data);
//       } catch (err) {
//         console.error("Error fetching product:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [id]);

//   if (loading) return <p className="text-center mt-20">Loading product...</p>;
//   if (!product) return <p className="text-center mt-20">Product not found.</p>;

//   return (
//     <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 mt-6">
//       <img
//         src={product.images[0]}
//         alt={product.title}
//         className="w-full h-96 object-contain mb-4"
//       />
//       <h1 className="text-2xl font-bold">{product.title}</h1>
//       <p className="text-orange-500 font-bold text-xl mt-2">${product.price}</p>
//       <p className="mt-4">{product.description}</p>
//       <Link
//         to="/cart"
//         className="inline-block mt-4 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
//       >
//         Add to Cart
//       </Link>
//     </div>
//   );
// }


import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center mt-20">Loading product...</p>;
  if (!product) return <p className="text-center mt-20">Product not found.</p>;

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6 mt-6 text-black">
      <img
        src={product.images[0]}
        alt={product.title}
        className="w-full h-96 object-contain mb-4"
      />
      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p className="text-orange-500 font-bold text-xl mt-2">${product.price}</p>
      <p className="mt-4">{product.description}</p>
      <button
        className="mt-4 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
      <Link to="/cart" className="ml-4 text-blue-500 hover:underline">Go to Cart</Link>
    </div>
  );
}
