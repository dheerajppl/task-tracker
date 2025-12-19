import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Card, Button } from "react-bootstrap";
import TaskTree from "../components/TaskTree";
import { getTasks, createTask, deleteTask } from "../services/task.service";
import { getProjectById } from "../services/project.service";
import { notifyError } from "../utils/toast";
import AddTaskForm from "../components/AddTaskForm";

export default function ProjectDetails() {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetchProject();
        fetchTasks();
    }, []);

    const fetchProject = async () => {
        try {
            const res = await getProjectById(id);
            setProject(res?.data?.data || null);
        } catch (err) {
            console.error("Failed to load tasks");
            notifyError("Failed to load tasks");
        }
    };

    const fetchTasks = async () => {
        try {
            const res = await getTasks(id);
            setTasks(res?.data?.data || []);
        } catch (err) {
            console.error("Failed to load tasks");
            notifyError("Failed to load tasks");
        }
    };

    if (!project) return null;

    return (
        <Container className="mt-4">
            <>
                <Card className="mb-3">
                    <Card.Body>
                        <h4>{project.name}</h4>
                        <p>{project.description}</p>
                    </Card.Body>
                </Card>
                <AddTaskForm projectId={id} refresh={fetchTasks} />
                <TaskTree tasks={tasks} projectId={id} refresh={fetchTasks} />
            </>
        </Container>
    );
}
