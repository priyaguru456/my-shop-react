// import { Link } from "react-router-dom";
// import useCartStore from "../stores/useCartStore";
// import "../styles/NavbarFooter.css";

// function Navbar() {
//   const cartCount = useCartStore((state) => state.cart.length);

//   return (
//     <nav className="navbar">
//       <h1 className="text-2xl font-bold">
//         <Link to="/">🛍️ MyShop</Link>
//       </h1>
//       <div>
//         <Link to="/">Home</Link>
//         <Link to="/cart">Cart ({cartCount})</Link>
//         <Link to="/checkout">Checkout</Link>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


import { Link } from "react-router-dom";
import useCartStore from "../stores/useCartStore";

export default function Navbar() {
  const cart = useCartStore((state) => state.cart);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar flex justify-between items-center p-4 bg-gray-900 text-white">
      <h1 className="text-2xl font-bold">
        <Link to="/">🛍️ MyShop</Link>
      </h1>

      <div className="flex items-center space-x-6">
        <Link to="/" className="hover:text-yellow-400">Home</Link>
        <Link to="/cart" className="relative hover:text-yellow-400">
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-4 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {cartCount}
            </span>
          )}
        </Link>
        <Link to="/checkout" className="hover:text-yellow-400">Checkout</Link>
      </div>
    </nav>
  );
}
