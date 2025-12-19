import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Card, Container } from "react-bootstrap";
import { loginUser } from "../services/auth.service";
import { notifyError, notifySuccess } from '../utils/toast'
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const data = await loginUser({ email, password });
      localStorage.setItem("token", data?.data?.accessToken);
      navigate("/projects");
    } catch (error) {
      notifyError(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <Container className="d-flex justify-content-center mt-5">
      <Card style={{ width: "400px" }}>
        <Card.Body>
          <h4>Login</h4>

          <Form onSubmit={submit}>
            <Form.Control
              className="mb-3"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <Form.Control
              className="mb-3"
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />

            <Button type="submit" className="w-100">
              Login
            </Button>
          </Form>

          <div className="text-center mt-3">
            <Link to="/register">Create account</Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
