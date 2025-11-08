import React, { useState } from 'react';
import {
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  Container,
  Card,
  CardBody
} from 'reactstrap';

const Signup = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Đăng ký với dữ liệu:", formData);
    // Gửi API hoặc xử lý logic tại đây
  };

  return (
    <Container style={{ maxWidth: '500px' }} className="mt-5">
      <Card>
        <CardBody>
          <h3 className="mb-4">Đăng ký</h3>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label for="username">Tên đăng nhập</Label>
              <Input
                type="text"
                name="username"
                id="username"
                onChange={handleChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label for="email">Email</Label>
              <Input
                type="email"
                name="email"
                id="email"
                onChange={handleChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label for="password">Mật khẩu</Label>
              <Input
                type="password"
                name="password"
                id="password"
                onChange={handleChange}
                required
              />
            </FormGroup>
            <Button color="primary" block>Đăng ký</Button>
          </Form>
        </CardBody>
      </Card>
    </Container>
  );
};

export default Signup;
