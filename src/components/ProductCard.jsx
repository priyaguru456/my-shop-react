// import useCartStore from "../stores/useCartStore";

// function ProductCard({ product }) {
//   const addToCart = useCartStore((state) => state.addToCart);

//   return (
//     <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition">
//       <img
//         src={product.image}
//         alt={product.name}
//         className="w-full h-48 object-cover"
//       />
//       <div className="p-4 flex flex-col justify-between">
//         <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
//         <p className="text-gray-700 font-bold mb-4">₹{product.price}</p>
//         <button
//           onClick={() => addToCart(product)}
//           className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
//         >
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// }

// export default ProductCard;



// import useCartStore from "../stores/useCartStore";

// function ProductCard({ product }) {
//   const addToCart = useCartStore((state) => state.addToCart);

//   return (
//     <div className="flex-shrink-0 w-64 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
//       {/* Image container */}
//       <div className="h-56 w-full overflow-hidden rounded-t-2xl">
//         <img
//           src={product.image}
//           alt={product.name}
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Product Info */}
//       <div className="p-4 flex flex-col justify-between">
//         <h3 className="text-lg font-semibold mb-2 text-gray-800">{product.name}</h3>
//         <p className="text-blue-600 font-bold text-lg mb-4">₹{product.price}</p>
//         <button
//           onClick={() => addToCart(product)}
//           className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-2 px-4 rounded-xl hover:from-indigo-700 hover:to-blue-600 transition"
//         >
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// }

// export default ProductCard;



// import useCartStore from "../stores/useCartStore";

// export default function ProductCard({ product }) {
//   const addToCart = useCartStore((state) => state.addToCart);

//   return (
//     <div className="product-card bg-gray-800 text-white p-4 rounded shadow">
//       <img src={product.images[0]} alt={product.title} className="w-full h-48 object-contain" />
//       <h2 className="mt-2">{product.title}</h2>
//       <p className="font-bold text-orange-400">${product.price}</p>
//       <button
//         onClick={() => addToCart(product)}
//         className="mt-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 rounded"
//       >
//         Add to Cart
//       </button>
//     </div>
//   );
// }


import useCartStore from "../stores/useCartStore";

export default function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="product-card p-4 bg-gray-800 text-white rounded shadow">
      <img src={product.images[0]} alt={product.title} className="w-full h-48 object-contain" />
      <h2 className="mt-2">{product.title}</h2>
      <p className="font-bold text-orange-400">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}
