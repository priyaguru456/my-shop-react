
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartPage() {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return <p className="text-center mt-20 text-xl">Your cart is empty.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cartItems.map((item) => (
        <div key={item.id} className="flex items-center justify-between bg-white p-4 mb-2 rounded shadow text-black">
          <div>
            <h2 className="font-semibold">{item.title}</h2>
            <p>Quantity: {item.quantity}</p>
            <p>Price: ${item.price * item.quantity}</p>
          </div>
          <button
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            onClick={() => removeFromCart(item.id)}
          >
            Remove
          </button>
        </div>
      ))}
      <h2 className="text-xl font-bold mt-4">Total: ${totalPrice}</h2>
      <button
        className="mt-4 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        onClick={clearCart}
      >
        Clear Cart
      </button>
    </div>
  );
}
