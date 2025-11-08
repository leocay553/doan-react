import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Card, Table, Space, Button, Typography, Row, Col } from 'antd';
import { DeleteOutlined, PlusOutlined, MinusOutlined } from '@ant-design/icons';
import { removeFromCart, updateQuantity, clearCart } from '../redux/cartSlice';
import { useNavigate } from "react-router-dom";


const { Title, Text } = Typography;



const Cart = () => {
    const navigate = useNavigate();
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();


    const formatPrice = (price) => `${price.toLocaleString()} VNĐ`;


    const columns = [
        {
            title: 'Sản phẩm',
            dataIndex: ['product', 'description'],
            key: 'description',
            render: (text, record) => (
                <Space direction="vertical" size={2}>
                    <Text strong>{text}</Text>
                    <Text type="secondary">ID: {record.id}</Text>
                </Space>
            )
        },
        {
            title: 'Giá',
            dataIndex: ['product', 'price'],
            key: 'price',
            render: (price) => formatPrice(price),
        },
        {
            title: 'Số lượng',
            dataIndex: 'quantity',
            key: 'quantity',
            render: (qty, record) => (
                <Space>
                    <Button
                        icon={<MinusOutlined />}
                        size="small"
                        onClick={() => dispatch(updateQuantity({ id: record.id, delta: -1 }))}
                        disabled={qty <= 1}
                    />
                    <Text strong>{qty}</Text>
                    <Button
                        icon={<PlusOutlined />}
                        size="small"
                        onClick={() => dispatch(updateQuantity({ id: record.id, delta: 1 }))}

                    />
                </Space>
            ),
        },
        {
            title: 'Tổng tiền',
            key: 'subtotal',
            render: (record) => {
                const subtotal = record.quantity * record.product.price;
                return <Text strong type="success">{formatPrice(subtotal)}</Text>;
            },
        },
        {
            title: 'Thao tác',
            key: 'action',
            render: (record) => (
                <Button
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => dispatch(removeFromCart(record.id))}
                >
                    Xóa
                </Button>
            ),
        },
    ];

    return (
        <div style={{ padding: '20px' }}>
            <Title level={2} style={{ textAlign: 'center' }}>🛒 Giỏ hàng của bạn</Title>

            {cart.items.length === 0 ? (
                <Card style={{ textAlign: 'center' }}>
                    <Text type="secondary">Giỏ hàng trống. Hãy thêm sản phẩm vào nhé!</Text>
                </Card>
            ) : (
                <Row gutter={[16, 16]}>
                    <Col xs={24} lg={16}>

                        <Table
                            columns={columns}
                            dataSource={cart.items}
                            rowKey="id"
                            pagination={false}
                            title={() => <Text strong>Danh sách sản phẩm ({cart.totalQuantity} món)</Text>}
                        />
                    </Col>

                    <Col xs={24} lg={8}>

                        <Card title="Tóm tắt Giỏ hàng">
                            <Space direction="vertical" style={{ width: '100%' }}>
                                <Row justify="space-between">
                                    <Text>Tổng số lượng:</Text>
                                    <Text strong>{cart.totalQuantity}</Text>
                                </Row>
                                <Row justify="space-between">
                                    <Title level={4}>Tổng thanh toán:</Title>
                                    <Title level={4} type="danger">{formatPrice(cart.totalAmount)}</Title>
                                </Row>
                                <Button
                                    type="primary"
                                    size="large"
                                    block
                                    style={{ marginTop: 15 }}
                                    onClick={() => navigate("/checkout")}
                                >
                                    Tiến hành Thanh toán
                                </Button>

                                <Button
                                    danger
                                    block
                                    onClick={() => dispatch(clearCart())}
                                >
                                    Xóa toàn bộ giỏ hàng
                                </Button>
                            </Space>
                        </Card>
                    </Col>
                </Row>
            )}
        </div>
    );
};

export default Cart;