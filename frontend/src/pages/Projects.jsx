import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Card, Form, Button, ListGroup } from "react-bootstrap";
import { getProjects, createProject, deleteProject } from "../services/project.service";
import { notifyError } from "../utils/toast";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const load = async () => {
    try {
      const res = await getProjects();
      setProjects(res?.data?.data || []);
    } catch (err) {
      notifyError("Failed to load projects");
    }
  };

  const create = async (e) => {
    try {
      console.log("Creating project with name:", name, "and description:", description);
      e.preventDefault();
      await createProject({ name, description });
      setName("");
      setDescription("");
      load();
    } catch (err) {
      notifyError("Failed to create project");
    }
  };

  const remove = async id => {
    try {
      await deleteProject(id);
      load();
    } catch (err) {
      notifyError("Failed to delete project");
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <Container className="mt-4">
      <Card className="mb-4">
        <Card.Body>
          <h5>Create Project</h5>

          <Form onSubmit={create}>
            <Form.Control
              className="mb-2"
              placeholder="Project Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
            <Form.Control
              className="mb-2"
              placeholder="Description"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
            />
            <Button type="submit" >Create</Button>
          </Form>
        </Card.Body>
      </Card>

      <Card>
        <Card.Body>
          <h5>Your Projects</h5>

          <ListGroup>
            {Array.isArray(projects) && projects?.map(p => (
              <ListGroup.Item
                key={p._id}
                className="d-flex justify-content-between align-items-center"
              >
                <Link to={`/projects/${p._id}`}>{p.name}</Link>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => remove(p._id)}
                >
                  Delete
                </Button>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Card.Body>
      </Card>
    </Container>
  );
}
