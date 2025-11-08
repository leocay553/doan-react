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

const Login = () => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });

  const handleChange = e => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Đăng nhập với:", credentials);
 
  };

  return (
    <Container style={{ maxWidth: '500px' }} className="mt-5">
      <Card>
        <CardBody>
          <h3 className="mb-4">Đăng nhập</h3>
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
              <Label for="password">Mật khẩu</Label>
              <Input
                type="password"
                name="password"
                id="password"
                onChange={handleChange}
                required
              />
            </FormGroup>
            <Button color="primary" block>Đăng nhập</Button>
          </Form>
        </CardBody>
      </Card>
    </Container>
  );
};

export default Login;
