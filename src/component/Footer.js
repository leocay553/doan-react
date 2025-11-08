import React from "react";
import { Layout, Row, Col, Divider, Typography } from "antd";
const { Footer } = Layout;
const { Title, Text, Link } = Typography;

const AppFooter = () => {
  return (
    <Footer
      style={{
        backgroundColor: "#001529",
        color: "#fff",
        padding: "50px 80px",
      }}
    >
      <Row gutter={[32, 32]}>
      
        <Col xs={24} sm={12} md={8}>
          <Title level={4} style={{ color: "#fff" }}>
            🛍 LeoShop
          </Title>
          <Text style={{ color: "#ccc" }}>
            LeoShop là cửa hàng trực tuyến chuyên cung cấp các sản phẩm công
            nghệ, thời trang và phụ kiện chất lượng cao với giá tốt nhất.
          </Text>
        </Col>

       
        <Col xs={24} sm={12} md={8}>
          <Title level={4} style={{ color: "#fff" }}>
            📞 Liên hệ
          </Title>
          <Text style={{ color: "#ccc", display: "block" }}>
            SĐT: 0123 456 789
          </Text>
          <Text style={{ color: "#ccc", display: "block" }}>
            Email: support@leoshop.vn
          </Text>
          <Text style={{ color: "#ccc", display: "block" }}>
            Địa chỉ: Binh duong
          </Text>
        </Col>

        {/* --- Cột 3: Mạng xã hội --- */}
        <Col xs={24} sm={12} md={8}>
          <Title level={4} style={{ color: "#fff" }}>
            🌐 Mạng xã hội
          </Title>
          <div>
            <Link
              href="https://facebook.com"
              target="_blank"
              style={{ color: "#1890ff", display: "block" }}
            >
              Facebook
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              style={{ color: "#ff4d4f", display: "block" }}
            >
              Instagram
            </Link>
            <Link
              href="https://tiktok.com"
              target="_blank"
              style={{ color: "#25F4EE", display: "block" }}
            >
              TikTok
            </Link>
          </div>
        </Col>
      </Row>

      <Divider style={{ borderColor: "#444" }} />

      <div style={{ textAlign: "center", color: "#aaa", marginTop: "20px" }}>
        © {new Date().getFullYear()} LeoShop. All rights reserved.
      </div>
    </Footer>
  );
};

export default AppFooter;
