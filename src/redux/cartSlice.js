
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // [{ id, product, quantity }, ...]
    totalQuantity: 0,
    totalAmount: 0,
  },
  reducers: {
    // 1. THÊM MỚI hoặc CẬP NHẬT số lượng sản phẩm
    addToCart: (state, action) => {
      const { id, product, quantity } = action.payload; // Lấy dữ liệu: { id, product, quantity }
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        // Nếu sản phẩm đã tồn tại, chỉ tăng số lượng
        existingItem.quantity += quantity;
      } else {
        // Nếu chưa tồn tại, thêm mới vào mảng
        state.items.push({ id, product, quantity });
      }
      
      // Cập nhật tổng số lượng và tổng tiền
      state.totalQuantity += quantity;
      state.totalAmount += product.price * quantity;
    },

    // 2. GIẢM số lượng hoặc XÓA sản phẩm
    removeFromCart: (state, action) => {
      const id = action.payload; // Chỉ cần ID sản phẩm để xóa
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalAmount -= existingItem.product.price * existingItem.quantity;
        // Xóa sản phẩm khỏi mảng items
        state.items = state.items.filter(item => item.id !== id);
      }
    },

    // 3. Cập nhật số lượng (+/-)
    updateQuantity: (state, action) => {
      const { id, delta } = action.payload; // delta: +1 hoặc -1
      const itemToUpdate = state.items.find(item => item.id === id);

      if (itemToUpdate) {
        // Kiểm tra để số lượng không nhỏ hơn 1
        const newQuantity = Math.max(1, itemToUpdate.quantity + delta);

        const quantityChange = newQuantity - itemToUpdate.quantity;
        
        itemToUpdate.quantity = newQuantity;

        // Cập nhật tổng số lượng và tổng tiền
        state.totalQuantity += quantityChange;
        state.totalAmount += itemToUpdate.product.price * quantityChange;
      }
    },
    
    // 4. Xóa toàn bộ giỏ hàng
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    }
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;