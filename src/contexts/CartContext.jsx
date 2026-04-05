import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Add a product to the cart (increase quantity if it already exists)
  const addToCart = (product) => {
    const stock = product.stock ?? product.quantity ?? (product.inStock ? 1 : 0);

    let result = { success: true, message: "" };

    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        if (exists.quantity + 1 > stock) {
          result = {
            success: false,
            message: `⚠️ Only ${stock} item${stock === 1 ? "" : "s"} available in stock.`,
          };
          return prev;
        }
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      if (stock <= 0) {
        result = {
          success: false,
          message: "⚠️ Current stock of this item is insufficient.",
        };
        return prev;
      }

      return [...prev, { ...product, stock, quantity: 1 }];
    });

    return result;
  };

  // Remove 1 quantity of a product; remove completely if quantity <= 0
  const removeFromCart = (productId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Clear all items from cart
  const clearCart = () => setCartItems([]);

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}