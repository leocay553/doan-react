import React, { useState } from "react";
import { Button, Card, CardBody, CardImg, CardTitle, CardText, Input } from "reactstrap";
import PaginationBar from "./PaginationBar";


const ProductItem = ({ product, onDelete, onUpdate }) => {
  const [editing, setEditing] = useState(false);
  const [desc, setDesc] = useState(product.description);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      // Gửi dữ liệu mới lên MockAPI (qua redux thunk onUpdate)
      onUpdate(product.id, { ...product, description: desc });
      setEditing(false);
    } else if (e.key === "Escape") {
      setEditing(false);
      setDesc(product.description);
    }
  };

  return (
    <Card style={{ width: "250px", margin: "10px" }}>
      <CardImg
        top
        width="100%"
        height="200px"
        src={product.image_url || "https://i.postimg.cc/GpHpp976/unnamed.webp"} // ✅ lấy ảnh từ API
        alt={product.name}
        style={{ objectFit: "cover" }}
      />
      <CardBody>
        <CardTitle tag="h5">
          {product.name || "Tên sản phẩm"}
        </CardTitle>

        {editing ? (
          <Input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <CardText onDoubleClick={() => setEditing(true)}>
            {desc || "Chưa có mô tả"}
          </CardText>
        )}

        <CardText>
          💵 {product.price} đ <br />
          📦 Tồn kho: {product.stock_quantity} <br />
          🏷 Danh mục: {product.category}
        </CardText>
        
        {/* <Button color="danger" size="sm" onClick={() => onDelete(product.id)}>
          Xóa
        </Button> */}
      </CardBody>
    </Card>
  );
};

export default ProductItem;
