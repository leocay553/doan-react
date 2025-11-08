// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchProducts } from "../redux/productsSlice";
// import { Row, Col, Input, Slider, Button, Pagination, Card, Space, Select } from "antd";
// import { PlusOutlined, MinusOutlined, ShoppingCartOutlined } from "@ant-design/icons";

// import images from "../assets/images/imageList";

// const ButtonGroup = Button.Group;
// const { Option } = Select;

// // 💡 Dữ liệu giả định cho bộ lọc (Giữ nguyên)
// const CATEGORIES = [
//   { value: "all", label: "Tất cả danh mục" },
//   { value: "cpu", label: "CPU" },
//   { value: "ram", label: "RAM" },
//   { value: "mainboard", label: "Mainboard" },
// ];

// const BRANDS = [
//   { value: "all", label: "Tất cả thương hiệu" },
//   { value: "intel", label: "Intel" },
//   { value: "amd", label: "AMD" },
// ];

// const Products = () => {
//   const dispatch = useDispatch();
//   const { products, status } = useSelector((state) => state.products);

//   const [filter, setFilter] = useState({
//     description: "",
//     category: "all",
//     brand: "all",
//     priceRange: [0, 2000],
//     stockRange: [0, 500],
//   });

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 8;
//   const [selectedQuantities, setSelectedQuantities] = useState({});

//   useEffect(() => {
//     if (status === "idle") dispatch(fetchProducts());
//   }, [dispatch, status]);

//   // 🔹 HÀM Xử lý số lượng (ĐÃ SỬA: SỬ DỤNG FUNCTIONAL UPDATE)
//   const handleQuantityChange = (id, delta, maxStock) => {
//     setSelectedQuantities(prevState => {
//       // Lấy số lượng hiện tại, mặc định là 1 nếu chưa có
//       const currentQty = prevState[id] || 1; 
//       let newQty = currentQty + delta;

//       // Giới hạn dưới: tối thiểu là 1
//       if (newQty < 1) newQty = 1;
//       // Giới hạn trên: tối đa là tồn kho
//       if (newQty > maxStock) newQty = maxStock;

//       // Trả về state mới với số lượng được cập nhật cho id sản phẩm
//       return { ...prevState, [id]: newQty };
//     });
//   };

//   // 🔹 HÀM Thêm vào giỏ hàng (Giữ nguyên)
//   const handleAddToCart = (product) => {
//     const qty = selectedQuantities[product.id] || 1;
//     // THỰC HIỆN: dispatch(addToCart({ product, quantity: qty })); 
//     alert(`Đã thêm ${qty} x ${product.description} vào giỏ hàng!`);
//   };

//   // 🔹 Lọc sản phẩm (Giữ nguyên logic của bạn)
//   const filteredProducts = products.filter((p) => {
//     const matchDescription = p.description
//       ? p.description.toLowerCase().includes(filter.description.toLowerCase())
//       : false;

//     const matchCategory = filter.category === "all" ||
//       (p.category && p.category.toLowerCase() === filter.category.toLowerCase());
//     const matchBrand = filter.brand === "all" ||
//       (p.brand && p.brand.toLowerCase() === filter.brand.toLowerCase());

//     const price = Number(p.price);
//     const stock = Number(p.stock_quantity);
//     const matchPrice = price >= filter.priceRange[0] && price <= filter.priceRange[1];
//     const matchStock = stock >= filter.stockRange[0] && stock <= filter.stockRange[1];

//     return matchDescription && matchCategory && matchBrand && matchPrice && matchStock;
//   });

//   // 🔹 Phân trang
//   const currentProducts = filteredProducts.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2 style={{ textAlign: "center" }}>🛒 Danh sách sản phẩm</h2>

//       {/* Bộ lọc */}
//       <Row gutter={[16, 16]} justify="start" style={{ marginBottom: 20 }}>
        
//         {/* LỌC THEO DANH MỤC */}
//         <Col>
//           <Select
//             value={filter.category}
//             style={{ width: 180 }}
//             placeholder="Chọn danh mục"
//             onChange={(value) => setFilter({ ...filter, category: value })}
//           >
//             {CATEGORIES.map(cat => (
//               <Option key={cat.value} value={cat.value}>{cat.label}</Option>
//             ))}
//           </Select>
//         </Col>

//         {/* LỌC THEO THƯƠNG HIỆU */}
//         <Col>
//           <Select
//             value={filter.brand}
//             style={{ width: 180 }}
//             placeholder="Chọn thương hiệu"
//             onChange={(value) => setFilter({ ...filter, brand: value })}
//           >
//             {BRANDS.map(brand => (
//               <Option key={brand.value} value={brand.value}>{brand.label}</Option>
//             ))}
//           </Select>
//         </Col>

//         {/* TÌM KIẾM THEO MÔ TẢ */}
//         <Col>
//           <Input
//             placeholder="Tìm theo mô tả"
//             value={filter.description}
//             onChange={(e) => setFilter({ ...filter, description: e.target.value })}
//             style={{ width: 180 }}
//           />
//         </Col>

//         {/* SLIDER GIÁ */}
//         <Col>
//           <div>Giá: {filter.priceRange[0]} - {filter.priceRange[1]}</div>
//           <Slider
//             range min={0} max={2000} step={50}
//             value={filter.priceRange}
//             onChange={(val) => setFilter({ ...filter, priceRange: val })}
//             style={{ width: 200 }}
//           />
//         </Col>

//         {/* SLIDER TỒN KHO */}
//         <Col>
//           <div>Tồn kho: {filter.stockRange[0]} - {filter.stockRange[1]}</div>
//           <Slider
//             range min={0} max={500} step={5}
//             value={filter.stockRange}
//             onChange={(val) => setFilter({ ...filter, stockRange: val })}
//             style={{ width: 200 }}
//           />
//         </Col>
//       </Row>

//       {/* Danh sách sản phẩm */}
//       <Row gutter={[16, 16]}>
//         {currentProducts.length > 0 ? (
//           currentProducts.map((p, index) => {
//             const imageIndex = (index + (currentPage - 1) * itemsPerPage) % images.length; // Điều chỉnh chỉ mục ảnh cho đúng trang
//             const imageUrl = images[imageIndex];
//             const currentQty = selectedQuantities[p.id] || 1;
//             const stockQty = Number(p.stock_quantity);

//             return (
//               <Col key={p.id} xs={24} sm={12} md={8} lg={6}>
//                 <Card
//                   hoverable
//                   cover={
//                     <img
//                       alt={p.description}
//                       src={imageUrl}
//                       // 💡 SỬA objectFit: cover -> contain để ảnh không bị mất chi tiết
//                       style={{ height: 180, objectFit: "contain" }} 
//                     />
//                   }
//                   title={p.description}
//                 >
//                   <p style={{ fontWeight: 'bold' }}>Giá: {p.price}</p>
//                   <p>Tồn kho: {p.stock_quantity}</p>

//                   {/* CONTROLS SỐ LƯỢNG VÀ CART */}
//                   <Space direction="horizontal" style={{ marginTop: 10, width: '100%', justifyContent: 'space-between' }}>
//                     <ButtonGroup>
//                       <Button 
//                         onClick={() => handleQuantityChange(p.id, -1, stockQty)} 
//                         disabled={currentQty <= 1} 
//                         icon={<MinusOutlined />} 
//                       />
//                       <Button style={{ pointerEvents: 'none' }}>
//                         {currentQty}
//                       </Button>
//                       <Button 
//                         onClick={() => handleQuantityChange(p.id, 1, stockQty)} 
//                         disabled={currentQty >= stockQty || stockQty === 0} 
//                         icon={<PlusOutlined />} 
//                       />
//                     </ButtonGroup>

//                     <Button 
//                       type="primary" 
//                       icon={<ShoppingCartOutlined />} 
//                       onClick={() => handleAddToCart(p)} 
//                       disabled={stockQty === 0}
//                     >
//                       Thêm
//                     </Button>
//                   </Space>
//                   {/* END CONTROLS */}

//                 </Card>
//               </Col>
//             );
//           })
//         ) : (
//           <p style={{ textAlign: "center", width: "100%", marginTop: 20 }}>Không có sản phẩm nào phù hợp</p>
//         )}
//       </Row>

//       {/* Phân trang */}
//       <Row justify="center" style={{ marginTop: 20 }}>
//         <Pagination
//           current={currentPage}
//           total={filteredProducts.length}
//           pageSize={itemsPerPage}
//           onChange={(page) => setCurrentPage(page)}
//           showSizeChanger={false}
//         />
//       </Row>
//     </div>
//   );
// };

// export default Products;
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productsSlice";
// ⭐ BỔ SUNG: Import action addToCart từ cartSlice
import { addToCart } from "../redux/cartSlice"; 
import { Row, Col, Input, Slider, Button, Pagination, Card, Space, Select } from "antd";
import { PlusOutlined, MinusOutlined, ShoppingCartOutlined } from "@ant-design/icons";

import images from "../assets/images/imageList";

const ButtonGroup = Button.Group;
const { Option } = Select;

// Dữ liệu giả định cho bộ lọc (Giữ nguyên)
const CATEGORIES = [
  { value: "all", label: "Tất cả danh mục" },
  { value: "cpu", label: "CPU" },
  { value: "ram", label: "RAM" },
  { value: "mainboard", label: "Mainboard" },
];

const BRANDS = [
  { value: "all", label: "Tất cả thương hiệu" },
  { value: "intel", label: "Intel" },
  { value: "amd", label: "AMD" },
];

const Products = () => {
  const dispatch = useDispatch();
  const { products, status } = useSelector((state) => state.products);

  const [filter, setFilter] = useState({
    description: "",
    category: "all",
    brand: "all",
    priceRange: [0, 2000],
    stockRange: [0, 500],
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [selectedQuantities, setSelectedQuantities] = useState({});

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [dispatch, status]);

  // 🔹 HÀM Xử lý số lượng (Đã fix lỗi ở lần trước)
  const handleQuantityChange = (id, delta, maxStock) => {
    setSelectedQuantities(prevState => {
      const currentQty = prevState[id] || 1; 
      let newQty = currentQty + delta;

      if (newQty < 1) newQty = 1;
      if (newQty > maxStock) newQty = maxStock;

      return { ...prevState, [id]: newQty };
    });
  };

  // 🔹 HÀM Thêm vào giỏ hàng (ĐÃ SỬA: Dispatch action Redux thực tế)
  const handleAddToCart = (product) => {
    const qty = selectedQuantities[product.id] || 1;

    // ⭐ GỌI DISPATCH THỰC TẾ ĐỂ LƯU VÀO GIỎ HÀNG REDUX
    dispatch(addToCart({ 
        id: product.id, 
        product: product, 
        quantity: qty 
    })); 
    
    alert(`Đã thêm ${qty} x ${product.description} vào giỏ hàng thành công!`); 
  };

  // 🔹 Lọc sản phẩm (Giữ nguyên)
  const filteredProducts = products.filter((p) => {
    const matchDescription = p.description
      ? p.description.toLowerCase().includes(filter.description.toLowerCase())
      : false;

    const matchCategory = filter.category === "all" ||
      (p.category && p.category.toLowerCase() === filter.category.toLowerCase());
    const matchBrand = filter.brand === "all" ||
      (p.brand && p.brand.toLowerCase() === filter.brand.toLowerCase());

    const price = Number(p.price);
    const stock = Number(p.stock_quantity);
    const matchPrice = price >= filter.priceRange[0] && price <= filter.priceRange[1];
    const matchStock = stock >= filter.stockRange[0] && stock <= filter.stockRange[1];

    return matchDescription && matchCategory && matchBrand && matchPrice && matchStock;
  });

  // 🔹 Phân trang
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>🛒 Danh sách sản phẩm</h2>

      {/* Bộ lọc */}
      <Row gutter={[16, 16]} justify="start" style={{ marginBottom: 20 }}>
        
        {/* LỌC THEO DANH MỤC */}
        <Col>
          <Select
            value={filter.category}
            style={{ width: 180 }}
            placeholder="Chọn danh mục"
            onChange={(value) => setFilter({ ...filter, category: value })}
          >
            {CATEGORIES.map(cat => (
              <Option key={cat.value} value={cat.value}>{cat.label}</Option>
            ))}
          </Select>
        </Col>

        {/* LỌC THEO THƯƠNG HIỆU */}
        <Col>
          <Select
            value={filter.brand}
            style={{ width: 180 }}
            placeholder="Chọn thương hiệu"
            onChange={(value) => setFilter({ ...filter, brand: value })}
          >
            {BRANDS.map(brand => (
              <Option key={brand.value} value={brand.value}>{brand.label}</Option>
            ))}
          </Select>
        </Col>

        {/* TÌM KIẾM THEO MÔ TẢ */}
        <Col>
          <Input
            placeholder="Tìm theo mô tả"
            value={filter.description}
            onChange={(e) => setFilter({ ...filter, description: e.target.value })}
            style={{ width: 180 }}
          />
        </Col>

        {/* SLIDER GIÁ */}
        <Col>
          <div>Giá: {filter.priceRange[0]} - {filter.priceRange[1]}</div>
          <Slider
            range min={0} max={2000} step={50}
            value={filter.priceRange}
            onChange={(val) => setFilter({ ...filter, priceRange: val })}
            style={{ width: 200 }}
          />
        </Col>

        {/* SLIDER TỒN KHO */}
        <Col>
          <div>Tồn kho: {filter.stockRange[0]} - {filter.stockRange[1]}</div>
          <Slider
            range min={0} max={500} step={5}
            value={filter.stockRange}
            onChange={(val) => setFilter({ ...filter, stockRange: val })}
            style={{ width: 200 }}
          />
        </Col>
      </Row>

      {/* Danh sách sản phẩm */}
      <Row gutter={[16, 16]}>
        {currentProducts.length > 0 ? (
          currentProducts.map((p, index) => {
            const imageIndex = (index + (currentPage - 1) * itemsPerPage) % images.length; 
            const imageUrl = images[imageIndex];
            const currentQty = selectedQuantities[p.id] || 1;
            const stockQty = Number(p.stock_quantity);

            return (
              <Col key={p.id} xs={24} sm={12} md={8} lg={6}>
                <Card
                  hoverable
                  cover={
                    <img
                      alt={p.description}
                      src={imageUrl}
                      style={{ height: 180, objectFit: "contain" }} 
                    />
                  }
                  title={p.description}
                >
                  <p style={{ fontWeight: 'bold' }}>Giá: {p.price}</p>
                  <p>Tồn kho: {p.stock_quantity}</p>

                  {/* CONTROLS SỐ LƯỢNG VÀ CART */}
                  <Space direction="horizontal" style={{ marginTop: 10, width: '100%', justifyContent: 'space-between' }}>
                    <ButtonGroup>
                      <Button 
                        onClick={() => handleQuantityChange(p.id, -1, stockQty)} 
                        disabled={currentQty <= 1} 
                        icon={<MinusOutlined />} 
                      />
                      <Button style={{ pointerEvents: 'none' }}>
                        {currentQty}
                      </Button>
                      <Button 
                        onClick={() => handleQuantityChange(p.id, 1, stockQty)} 
                        disabled={currentQty >= stockQty || stockQty === 0} 
                        icon={<PlusOutlined />} 
                      />
                    </ButtonGroup>

                    <Button 
                      type="primary" 
                      icon={<ShoppingCartOutlined />} 
                      onClick={() => handleAddToCart(p)} 
                      disabled={stockQty === 0}
                    >
                      Thêm
                    </Button>
                  </Space>
                  {/* END CONTROLS */}

                </Card>
              </Col>
            );
          })
        ) : (
          <p style={{ textAlign: "center", width: "100%", marginTop: 20 }}>Không có sản phẩm nào phù hợp</p>
        )}
      </Row>

      {/* Phân trang */}
      <Row justify="center" style={{ marginTop: 20 }}>
        <Pagination
          current={currentPage}
          total={filteredProducts.length}
          pageSize={itemsPerPage}
          onChange={(page) => setCurrentPage(page)}
          showSizeChanger={false}
        />
      </Row>
    </div>
  );
};

export default Products;