// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addProduct } from "../redux/productsSlice.js";
// import images from "../assets/images/imageList.js";

// import {
//   Button,
//   Form,
//   FormGroup,
//   Input,
//   Label,
//   Pagination,
//   PaginationItem,
//   PaginationLink,
//   Card,
//   CardBody,
// } from "reactstrap";

// export const AddProduct = () => {
//   const dispatch = useDispatch();
//   const products = useSelector((state) => state.products.products); // 🔁 lấy từ Redux

//   const [description, setDescription] = useState("");
//   const [price, setPrice] = useState("");
//   const [stock, setStock] = useState("");
//   const [category, setCategory] = useState("");
//   const [imageUrl, setImageUrl] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!description || !price) {
//       alert("Vui lòng nhập mô tả và giá sản phẩm.");
//       return;
//     }
//   const index = products.length % images.length; // 🔁 lặp hình nếu vượt số lượng ảnh

//     dispatch(
//       addProduct({
//         description: description || `Sản phẩm ${products.length + 1}`,
//         price: Number(price) || 0,
//         stock_quantity: Number(stock) || 0,
//         category: category || "other",
//         image_url: images[index], // ✅ lấy hình theo thứ tự
//       })
//     );

//     setDescription("");
//     setPrice("");
//     setStock("");
//     setCategory("");
//   };

//   //   dispatch(
//   //     addProduct({
//   //       description,
//   //       price: Number(price),
//   //       stock_quantity: Number(stock) || 0,
//   //       category: category || "other",
//   //       image_url:
//   //         imageUrl ||
//   //         "https://drive.google.com/uc?export=view&id=1flaabUQPOyHkq9SC1EZy3WnXIWJcosd_", // ✅ link Google Drive dạng nhúng
//   //     })
//   //   );

//   //   // Reset form
//   //   setDescription("");
//   //   setPrice("");
//   //   setStock("");
//   //   setCategory("");
//   //   setImageUrl("");
//   // };

 
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

  
//   const totalPages = Math.ceil(products.length / itemsPerPage);
//   const currentProducts = products.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   return (
//     <div className="container mt-4">
//       <h4>🛒 Thêm sản phẩm mới</h4>
//       <Form onSubmit={handleSubmit} className="mb-4">
//         <FormGroup>
//           <Label>Mô tả (Description)</Label>
//           <Input
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             placeholder="Nhập mô tả sản phẩm"
//           />
//         </FormGroup>
//         <FormGroup>
//           <Label>Giá (VNĐ)</Label>
//           <Input
//             type="number"
//             value={price}
//             onChange={(e) => setPrice(e.target.value)}
//             placeholder="Giá sản phẩm"
//           />
//         </FormGroup>
//         <FormGroup>
//           <Label>Số lượng tồn kho</Label>
//           <Input
//             type="number"
//             value={stock}
//             onChange={(e) => setStock(e.target.value)}
//             placeholder="Số lượng tồn"
//           />
//         </FormGroup>
//         <FormGroup>
//           <Label>Danh mục</Label>
//           <Input
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             placeholder="Danh mục (VD: quần áo, đồ ăn...)"
//           />
//         </FormGroup>
//         <FormGroup>
//           <Label>Link hình ảnh</Label>
//           <Input
//             value={imageUrl}
//             onChange={(e) => setImageUrl(e.target.value)}
//             placeholder="Link ảnh sản phẩm"
//           />
//         </FormGroup>
//         <Button color="primary" type="submit">
//           Thêm sản phẩm
//         </Button>
//       </Form>

//       <hr />

//       <h5>📦 Danh sách sản phẩm</h5>
//       <div className="d-flex flex-wrap gap-3">
//         {currentProducts.map((product, index) => (
//           <Card key={index} style={{ width: "18rem" }}>
//             <img
//               alt="product"
//               src={product.image_url}
//               style={{ height: "180px", objectFit: "cover" }}
//             />
//             <CardBody>
//               <h5>{product.description}</h5>
//               <p>Giá: {product.price.toLocaleString()} VNĐ</p>
//               <p>Tồn kho: {product.stock_quantity}</p>
//               <p>Danh mục: {product.category}</p>
//             </CardBody>
//           </Card>
//         ))}
//       </div>

     
//       <Pagination className="mt-4">
//         <PaginationItem disabled={currentPage === 1}>
//           <PaginationLink
//             previous
//             onClick={() => setCurrentPage(currentPage - 1)}
//           />
//         </PaginationItem>

//         {[...Array(totalPages)].map((_, index) => (
//           <PaginationItem
//             key={index}
//             active={currentPage === index + 1}
//           >
//             <PaginationLink onClick={() => setCurrentPage(index + 1)}>
//               {index + 1}
//             </PaginationLink>
//           </PaginationItem>
//         ))}

//         <PaginationItem disabled={currentPage === totalPages}>
//           <PaginationLink
//             next
//             onClick={() => setCurrentPage(currentPage + 1)}
//           />
//         </PaginationItem>
//       </Pagination>
//     </div>
//   );
// };
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, fetchProducts } from "../redux/productsSlice.js"; // ✅ thêm fetchProducts
import images from "../assets/images/imageList.js";
import {
  Button,
  Form,
  FormGroup,
  Input,
  Label,
  Pagination,
  PaginationItem,
  PaginationLink,
  Card,
  CardBody,
} from "reactstrap";

export const AddProduct = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);

  // 🔹 State form
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  // 🔹 Thêm sản phẩm mới
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!description || !price) {
      alert("Vui lòng nhập mô tả và giá sản phẩm!");
      return;
    }

    const index = products.length % images.length;

    await dispatch(
      addProduct({
        description,
        price: Number(price) || 0,
        stock_quantity: Number(stock) || 0,
        category: category || "Khác",
        image_url: imageUrl || images[index],
      })
    );

    // ✅ Load lại danh sách sau khi thêm
    dispatch(fetchProducts());

    // reset form
    setDescription("");
    setPrice("");
    setStock("");
    setCategory("");
    setImageUrl("");
  };

  // 🔹 Phân trang
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const currentProducts = products.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="container mt-4">
      <h4>🛒 Thêm sản phẩm mới</h4>
      <Form onSubmit={handleSubmit} className="mb-4">
        <FormGroup>
          <Label>Mô tả (Description)</Label>
          <Input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Nhập mô tả sản phẩm"
          />
        </FormGroup>
        <FormGroup>
          <Label>Giá (VNĐ)</Label>
          <Input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Giá sản phẩm"
          />
        </FormGroup>
        <FormGroup>
          <Label>Tồn kho</Label>
          <Input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="Số lượng tồn"
          />
        </FormGroup>
        <FormGroup>
          <Label>Danh mục</Label>
          <Input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Danh mục (VD: CPU, GPU, Mainboard...)"
          />
        </FormGroup>
        <FormGroup>
          <Label>Ảnh (Image URL)</Label>
          <Input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Link ảnh sản phẩm (tùy chọn)"
          />
        </FormGroup>
        <Button color="primary" type="submit">
          ➕ Thêm sản phẩm
        </Button>
      </Form>

      <hr />
      <h5>📦 Danh sách sản phẩm</h5>

      <div className="d-flex flex-wrap gap-3">
        {currentProducts.map((product, index) => (
          <Card key={index} style={{ width: "18rem" }}>
            <img
              alt="product"
              src={product.image_url}
              style={{ height: "180px", objectFit: "cover" }}
            />
            <CardBody>
              <h6>{product.description}</h6>
              <p>💵 {product.price.toLocaleString()} VNĐ</p>
              <p>📦 {product.stock_quantity}</p>
              <p>🏷 {product.category}</p>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* 🔹 Pagination */}
      <Pagination className="mt-4">
        <PaginationItem disabled={currentPage === 1}>
          <PaginationLink previous onClick={() => setCurrentPage(currentPage - 1)} />
        </PaginationItem>

        {[...Array(totalPages)].map((_, index) => (
          <PaginationItem key={index} active={currentPage === index + 1}>
            <PaginationLink onClick={() => setCurrentPage(index + 1)}>
              {index + 1}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem disabled={currentPage === totalPages}>
          <PaginationLink next onClick={() => setCurrentPage(currentPage + 1)} />
        </PaginationItem>
      </Pagination>
    </div>
  );
};

    


