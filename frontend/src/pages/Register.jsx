import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Card, Container } from "react-bootstrap";
import { registerUser } from "../services/auth.service"
import { notifyError, notifySuccess } from '../utils/toast'


export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      await registerUser({ email, password });
      notifySuccess("Registration successful! Please login.");
      navigate("/");
    } catch (err) {
      notifyError("Registration failed. Please try again.");
    }
  };

  return (
    <Container className="d-flex justify-content-center mt-5">
      <Card style={{ width: "400px" }}>
        <Card.Body>
          <h4 className="mb-3">Register</h4>

          <Form onSubmit={submit}>
            <Form.Group className="mb-3">
              <Form.Control
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Button type="submit" className="w-100">
              Register
            </Button>
          </Form>

          <div className="text-center mt-3">
            <Link to="/">Back to Login</Link>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
