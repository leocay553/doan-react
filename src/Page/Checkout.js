import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Card, Typography, Input, Form, Button, message } from "antd";
import { clearCart } from "../redux/cartSlice";

const { Title } = Typography;

const Checkout = () => {
  const cart = useSelector((state) => state.cart.items); // ✅ LẤY ITEMS
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const onFinish = (values) => {
    if (!cart || cart.length === 0) {
      message.error("Giỏ hàng trống, hãy thêm sản phẩm!");
      return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = {
      id: Date.now(),
      customer: values,
      items: cart,
      total,
      date: new Date().toLocaleString(),
    };

    const oldOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([order, ...oldOrders]));

    message.success("✅ Đặt hàng thành công!");

    dispatch(clearCart());
    form.resetFields();
  };

  return (
    <div style={{ maxWidth: 600, margin: "30px auto" }}>
      <Card>
        <Title level={3}>Thông tin giao hàng</Title>

        <Form form={form} layout="vertical" onFinish={onFinish} autoComplete="off">
          <Form.Item
            name="name"
            label="Họ và Tên"
            rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}
          >
            <Input placeholder="Nhập họ tên" />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Số điện thoại"
            rules={[{ required: true, message: "Vui lòng nhập số điện thoại" }]}
          >
            <Input placeholder="Nhập số điện thoại" />
          </Form.Item>

          <Form.Item
            name="address"
            label="Địa chỉ giao hàng"
            rules={[{ required: true, message: "Vui lòng nhập địa chỉ" }]}
          >
            <Input placeholder="Nhập địa chỉ giao hàng" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" size="large" block htmlType="submit">
              ✅ Xác nhận đặt hàng
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Checkout;
