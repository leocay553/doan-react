import React, { createContext, useContext, useState } from "react";

// Tạo context
const CartContext = createContext();

// Custom hook để dùng nhanh
export const useCart = () => useContext(CartContext);

// Provider cho toàn app
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // 👉 Thêm sản phẩm vào giỏ
  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        // Nếu đã có, tăng số lượng
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        // Nếu chưa có, thêm mới
        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  // 👉 Xóa sản phẩm
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // 👉 Xóa toàn bộ
  const clearCart = () => setCartItems([]);

  // 👉 Tổng số lượng
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // 👉 Tổng giá
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
