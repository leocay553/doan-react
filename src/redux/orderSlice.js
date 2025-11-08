import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  orders: [], // danh sách đơn hàng
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    addOrder: (state, action) => {
      state.orders.push({
        id: Date.now(), // id đơn hàng tạm
        ...action.payload, // thông tin: name, phone, address, cart
      });
    },
  },
});

export const { addOrder } = orderSlice.actions;
export default orderSlice.reducer;
