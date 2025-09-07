
// src/pages/Checkout.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useCartStore from "../stores/useCartStore";

export default function Checkout() {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const navigate = useNavigate();

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [message, setMessage] = useState("");

  const handlePayment = (e) => {
    e.preventDefault();
    if (!name || !cardNumber || !cvv) {
      setMessage("Please fill all the fields.");
      return;
    }

    clearCart();          // clear cart
    navigate("/success"); // redirect to Success page
  };

  if (cart.length === 0) {
    return <h2 className="p-4 text-white">Your cart is empty.</h2>;
  }

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      <div className="space-y-4 mb-6">
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between bg-gray-800 p-4 rounded">
            <div>
              <h3 className="font-semibold">{item.title}</h3>
              <p>Quantity: {item.quantity}</p>
            </div>
            <p>${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}
      </div>

      <h3 className="text-xl font-bold mb-4">Total: ${totalPrice.toFixed(2)}</h3>

      <form className="bg-gray-700 p-4 rounded max-w-md" onSubmit={handlePayment}>
        <h3 className="text-lg font-semibold mb-2">Payment Details</h3>
        <input
          type="text"
          placeholder="Name on Card"
          className="w-full mb-2 p-2 rounded text-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Card Number"
          className="w-full mb-2 p-2 rounded text-black"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
        />
        <input
          type="text"
          placeholder="CVV"
          className="w-full mb-2 p-2 rounded text-black"
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
        />
        <button
          type="submit"
          className="mt-2 w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          Pay Now
        </button>
      </form>

      {message && <p className="mt-4 text-green-400 font-bold">{message}</p>}
    </div>
  );
}
