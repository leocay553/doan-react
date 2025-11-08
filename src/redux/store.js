
// import { configureStore } from "@reduxjs/toolkit";
// // Xóa các dòng này:
// // import counterReducer from "./counterSlice";
// // import userReducer from "./userSlice";
// import productReducer from "./productsSlice"; // Giữ lại cái này

// const store = configureStore({
//   reducer: {
//     // Xóa các dòng này:
//     // counter: counterReducer,
//     // user: userReducer,
//     products: productReducer,
//     cart: cartReducer,
//   },
// });

// export default store;
import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productsSlice";
import cartReducer from "./cartSlice";

const store = configureStore({
  reducer: {
    products: productReducer,

    cart: cartReducer,
  },
});

export default store;