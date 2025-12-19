import { useState } from "react";
import { Button, Form, Card } from "react-bootstrap";
import { createTask } from "../services/task.service"
import { notifyError, notifySuccess } from "../utils/toast";
export default function AddTaskForm({ projectId, refresh, parentTaskId = null }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const submit = async (e) => {
        try {
            e.preventDefault();
            setLoading(true);
            await createTask({ title, description, projectId, parentTaskId });
            notifySuccess("Task created successfully");
            setTitle("");
            setDescription("");
            refresh();
        } catch (err) {
            console.error("Failed to create task");
            notifyError("Failed to create task");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="mb-2">
            <Card.Body>
                <Form onSubmit={submit}>
                    <Form.Control
                        className="mb-2"
                        placeholder="Task title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />

                    <Form.Control
                        className="mb-2"
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <Button size="sm" type="submit" disabled={loading}>
                        {parentTaskId ? "Add Sub-task" : "Add Task"}
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    );
}
