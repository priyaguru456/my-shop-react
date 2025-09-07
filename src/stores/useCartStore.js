// import { create } from "zustand";

// const useCartStore = create((set) => ({
//   cart: [],

//   addToCart: (product) =>
//     set((state) => {
//       const existing = state.cart.find((p) => p.id === product.id);
//       if (existing) {
//         return {
//           cart: state.cart.map((p) =>
//             p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
//           ),
//         };
//       } else {
//         return { cart: [...state.cart, { ...product, quantity: 1 }] };
//       }
//     }),

//   removeFromCart: (id) =>
//     set((state) => ({ cart: state.cart.filter((p) => p.id !== id) })),

//   clearCart: () => set({ cart: [] }),
// }));

// export default useCartStore;



import { create } from "zustand";

const useCartStore = create((set) => ({
  cart: [],

  addToCart: (product) =>
    set((state) => {
      const existing = state.cart.find((p) => p.id === product.id);
      if (existing) {
        // increment quantity if product already exists
        return {
          cart: state.cart.map((p) =>
            p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
          ),
        };
      } else {
        // add new product with quantity 1
        return { cart: [...state.cart, { ...product, quantity: 1 }] };
      }
    }),

  removeFromCart: (id) =>
    set((state) => ({ cart: state.cart.filter((p) => p.id !== id) })),

  clearCart: () => set({ cart: [] }),
}));

export default useCartStore;
