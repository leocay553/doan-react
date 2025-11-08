// import React, { useState, useEffect } from "react";
// import { Menu, Switch, Tooltip, Drawer, Button } from "antd";
// import { Link } from "react-router-dom";
// import {
//   UserOutlined,
//   BulbOutlined,
//   BulbFilled,
//   ShoppingOutlined,
//   PlusCircleOutlined,
//   InfoCircleOutlined,
//   HistoryOutlined,
//   LoginOutlined,
//   MenuOutlined,
// } from "@ant-design/icons";
// import "./Header.css";
// import { ShoppingCartOutlined } from "@ant-design/icons";
// import { useCart } from "../context/CartContext";


// const Header = ({ isDarkMode, toggleTheme }) => {
//   const [drawerVisible, setDrawerVisible] = useState(false);

//   const showDrawer = () => setDrawerVisible(true);
//   const closeDrawer = () => setDrawerVisible(false);


//   useEffect(() => {
//     const header = document.querySelector(".header");
//     if (isDarkMode) {
//       header.classList.add("dark-mode");
//       header.classList.remove("light-mode");
//     } else {
//       header.classList.add("light-mode");
//       header.classList.remove("dark-mode");
//     }
//   }, [isDarkMode]);

//   const renderMenuItems = (isMain = false) => (
//     <>
//       <Menu.Item key="add" icon={<PlusCircleOutlined />}>
//         <Link to="/add">Thêm sản phẩm</Link>
//       </Menu.Item>
//       <Menu.Item key="orders" icon={<HistoryOutlined />}>
//         <Link to="/orders">Lịch sử đơn hàng</Link>
//       </Menu.Item>
//       <Menu.Item key="about" icon={<InfoCircleOutlined />}>
//         <Link to="/about">Giới thiệu</Link>
//       </Menu.Item>

//       {!isMain && (
//         <>
//           <Menu.Item key="login" icon={<LoginOutlined />}>
//             <Link to="/login">Login</Link>
//           </Menu.Item>
//           <Menu.Item key="signup">
//             <Link to="/signup">Sign up</Link>
//           </Menu.Item>
//           <Menu.Item key="profile" icon={<UserOutlined />}>
//             <Link to="/profile">Profile</Link>
//           </Menu.Item>
//         </>
//       )}
//     </>
//   );

//   return (
//     <header className={`header ${isDarkMode ? "dark-mode" : "light-mode"}`}>

//       <Link to="/" className="header-logo">
//         <ShoppingOutlined className="logo-icon" />
//         <span className="logo-text">Trang chủ</span>
//       </Link>


//       <div className="menu-center">
//         <Menu mode="horizontal" selectable={false}>
//           {renderMenuItems(true)}
//         </Menu>
//       </div>


//       <div className="header-right">
//         <div className="menu-right">
//           <Menu mode="horizontal" selectable={false}>
//             <Menu.Item key="login" icon={<LoginOutlined />}>
//               <Link to="/login">Login</Link>
//             </Menu.Item>
//             <Menu.Item key="signup">
//               <Link to="/signup">Sign up</Link>
//             </Menu.Item>
//               <Menu.Item key="cart" icon={<ShoppingCartOutlined />}>
//               <Link to="/cart">Giỏ Hàng</Link>
//             </Menu.Item>
//             <Menu.Item key="profile" icon={<UserOutlined />}>
//               <Link to="/profile">Profile</Link>
//             </Menu.Item>
//           </Menu>
//         </div>


//         <Tooltip title={isDarkMode ? "Chuyển sang sáng" : "Chuyển sang tối"}>
//           <Switch
//             checkedChildren={<BulbFilled />}
//             unCheckedChildren={<BulbOutlined />}
//             checked={isDarkMode}
//             onChange={toggleTheme}
//             className="theme-switch"
//           />
//         </Tooltip>


//         <Button
//           className="menu-toggle"
//           type="text"
//           icon={<MenuOutlined />}
//           onClick={showDrawer}
//         />
//       </div>


//       <Drawer
//         title="Menu"
//         placement="right"
//         onClose={closeDrawer}
//         open={drawerVisible}
//         className={isDarkMode ? "drawer-dark" : "drawer-light"}
//       >
//         <Menu
//           mode="vertical"
//           selectable={false}
//           onClick={closeDrawer}
//         >
//           {renderMenuItems()}
//         </Menu>
//       </Drawer>
//     </header>
//   );
// };

// export default Header;

import React, { useState, useEffect } from "react";
import { Menu, Switch, Tooltip, Drawer, Button, Badge } from "antd"; // ⭐ THÊM Badge
import { Link } from "react-router-dom";
import {
  UserOutlined,
  BulbOutlined,
  BulbFilled,
  ShoppingOutlined,
  PlusCircleOutlined,
  InfoCircleOutlined,
  HistoryOutlined,
  LoginOutlined,
  MenuOutlined,
  ShoppingCartOutlined, 
} from "@ant-design/icons";
import { useSelector } from "react-redux"; 
import "./Header.css";
 

const Header = ({ isDarkMode, toggleTheme }) => {
  const [drawerVisible, setDrawerVisible] = useState(false);

  const showDrawer = () => setDrawerVisible(true);
  const closeDrawer = () => setDrawerVisible(false);

  
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  

  useEffect(() => {
   
    const header = document.querySelector(".header");
    if (header) {
      header.classList.toggle("dark-mode", isDarkMode);
      header.classList.toggle("light-mode", !isDarkMode);
    }
  }, [isDarkMode]);

  const renderMenuItems = (isMain = false) => (
    <>
      <Menu.Item key="add" icon={<PlusCircleOutlined />}>
        <Link to="/add">Thêm sản phẩm</Link>
      </Menu.Item>
      <Menu.Item key="order-history" icon={<HistoryOutlined />}>
        <Link to="/order-history">Lịch sử đơn hàng</Link>
      </Menu.Item>
      <Menu.Item key="about" icon={<InfoCircleOutlined />}>
        <Link to="/about">Giới thiệu</Link>
      </Menu.Item>
      {/* Giỏ Hàng chỉ xuất hiện ở menu chính */}
      {isMain && (
        <Menu.Item key="cart" className="desktop-cart-menu-item">
          <Link to="/cart" style={{ display: 'flex', alignItems: 'center' }}>
            <Badge count={totalQuantity} showZero size="small">
              <ShoppingCartOutlined style={{ fontSize: '16px', marginRight: '4px' }} />
            </Badge>
            Giỏ Hàng
          </Link>
        </Menu.Item>
      )}

      {!isMain && ( // Các menu chỉ hiện ở phần tử khác (ví dụ: Drawer)
        <>
          <Menu.Item key="cart-mobile" icon={<ShoppingCartOutlined />}>
            <Link to="/cart" onClick={closeDrawer}>
              Giỏ Hàng ({totalQuantity})
            </Link>
          </Menu.Item>
          <Menu.Item key="login" icon={<LoginOutlined />}>
            <Link to="/login">Login</Link>
          </Menu.Item>
          <Menu.Item key="signup">
            <Link to="/signup">Sign up</Link>
          </Menu.Item>
          <Menu.Item key="profile" icon={<UserOutlined />}>
            <Link to="/profile">Profile</Link>
          </Menu.Item>
        </>
      )}
    </>
  );

  return (
    <header className={`header ${isDarkMode ? "dark-mode" : "light-mode"}`}>

      <Link to="/" className="header-logo">
        <ShoppingOutlined className="logo-icon" />
        <span className="logo-text">Trang chủ</span>
      </Link>


      <div className="menu-center">
        <Menu mode="horizontal" selectable={false}>
          {renderMenuItems(true)}
        </Menu>
      </div>


      <div className="header-right">
        <div className="menu-right">
          <Menu mode="horizontal" selectable={false}>
            <Menu.Item key="login" icon={<LoginOutlined />}>
              <Link to="/login">Login</Link>
            </Menu.Item>
            <Menu.Item key="signup">
              <Link to="/signup">Sign up</Link>
            </Menu.Item>

  
            <Menu.Item key="cart-icon-only" style={{ padding: '0 10px' }}>
              <Link to="/cart">
                <Badge
                  count={totalQuantity}
                  showZero
                  // offset={[4, 0]} // Tùy chỉnh vị trí của badge
                  style={{ marginRight: 0 }}
                >
                  <ShoppingCartOutlined style={{ fontSize: '20px' }} />
                </Badge>
              </Link>
            </Menu.Item>
            

            <Menu.Item key="profile" icon={<UserOutlined />}>
              <Link to="/profile">Profile</Link>
            </Menu.Item>
          </Menu>
        </div>


        <Tooltip title={isDarkMode ? "Chuyển sang sáng" : "Chuyển sang tối"}>
          <Switch
            checkedChildren={<BulbFilled />}
            unCheckedChildren={<BulbOutlined />}
            checked={isDarkMode}
            onChange={toggleTheme}
            className="theme-switch"
          />
        </Tooltip>


        <Button
          className="menu-toggle"
          type="text"
          icon={<MenuOutlined />}
          onClick={showDrawer}
        />
      </div>


      <Drawer
        title="Menu"
        placement="right"
        onClose={closeDrawer}
        open={drawerVisible}
        className={isDarkMode ? "drawer-dark" : "drawer-light"}
      >
        <Menu
          mode="vertical"
          selectable={false}
          onClick={closeDrawer}
        >
         
          {renderMenuItems()}
        </Menu>
      </Drawer>
    </header>
  );
};

export default Header;
