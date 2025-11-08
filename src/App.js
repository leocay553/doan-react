import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout, Typography } from "antd";

import Header from "./component/Header";
import Products from "./component/Products";
import { AddProduct } from "./component/AddProducts";
import Signup from "./Page/Signup";
import Login from "./Page/Login";
import AppFooter from "./component/Footer";
import Cart from "./Page/Cart.js";
import { CartProvider } from "./context/CartContext";
import Checkout from "./Page/Checkout";
import OrderHistory from "./Page/OrderHistory";

import "./global.css";

const { Content } = Layout;
const { Text, Title } = Typography;


const About = () => (
  <div style={{ textAlign: "center", padding: "30px" }}>
    <Title level={3}>💻 Web bán linh kiện PC</Title>
    <Text>Trang web cung cấp linh kiện và thiết bị PC chất lượng cao.</Text>
  </div>
);

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  
  useEffect(() => {
    document.body.className = isDarkMode ? "dark-mode" : "light-mode";
  }, [isDarkMode]);

  return (
    <Router>
    
      <CartProvider>
        <Layout style={{ minHeight: "100vh" }}>
         
          <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

          <Content style={{ padding: "20px 50px" }}>
            <Routes>
              <Route path="/" element={<Products />} />
              <Route path="/add" element={<AddProduct />} />
              <Route path="/about" element={<About />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/login" element={<Login />} />
              <Route path="/cart" element={<Cart />} /> 
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-history" element={<OrderHistory />} />
            </Routes>
          </Content>

     
          <AppFooter />
        </Layout>
      </CartProvider>
    </Router>
  );
};

export default App;
