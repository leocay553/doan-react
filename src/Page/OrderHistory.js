import React from "react";
import { Card, Typography, Tag, Empty } from "antd";

const { Title, Text } = Typography;

const OrderHistory = () => {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  console.log(orders[0].items[0].product.stock_quatity)

  const total = orders[0].items[0].product.price * orders[0].items[0].product.stock_quatity

  if (!orders.length) {
    return (
      <div style={{ maxWidth: 600, margin: "40px auto", textAlign: "center" }}>
        <Empty description="Chưa có đơn hàng nào" />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: "30px auto" }}>
      <Title level={3}>📦 Lịch sử đơn hàng</Title>

      {orders.map((order) => (
        <Card
          key={order.id}
          style={{
            marginBottom: 20,
            borderRadius: 12,
            border: "1px solid #eee",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}
        >
          <div style={{ marginBottom: 10 }}>
            <Text strong>Mã đơn:</Text> #{order.id}
          </div>
          <div style={{ marginBottom: 10 }}>
            <Text strong>Ngày đặt:</Text> {order.date}
          </div>

          <div style={{ marginTop: 10, marginBottom: 15 }}>
            {order.items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}
              >
                <span>
                  {item.name}{" "}
                  <Tag color="blue">x{item.quantity}</Tag>
                </span>
                <span>{ (orders[0].items[0].product.price).toLocaleString()}₫</span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              borderTop: "1px solid #eee",
              paddingTop: 10,
            }}
          >
            <Text strong>Tổng tiền:</Text>
            <Text strong style={{ color: "#d4380d", fontSize: 18 }}>
              {order.total}₫
            </Text>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default OrderHistory;
