import { useState } from "react";
import { deleteTask } from '../services/task.service';
import { Button } from "react-bootstrap";
import { notifyError, notifySuccess } from "../utils/toast";
import AddTaskForm from "./AddTaskForm";

export default function TaskNode({ task, refresh, level = 0 }) {
    const [open, setOpen] = useState(true);
    const [showAdd, setShowAdd] = useState(false);

    const handleDeleteTask = async () => {
        try {
            await deleteTask(task._id);
            notifySuccess("Task deleted successfully");
            refresh();
        } catch (err) {
            console.error("Failed to delete task");
            notifyError("Failed to delete task");
        }
    };

    return (
        <div style={{ marginLeft: level * 20, marginBottom: '8px' }}>
            <div className="d-flex align-items-center gap-2 mb-2">
                {task.children.length > 0 && (
                    <Button size="sm" onClick={() => setOpen(!open)}>
                        {open ? "-" : "+"}
                    </Button>
                )}

                <strong>{task.title}</strong>
                <Button
                    size="sm"
                    variant={showAdd ? "secondary" : "primary"}
                    onClick={() => setShowAdd(!showAdd)}
                >
                    {showAdd ? "Close" : "+ Sub"}
                </Button>
                <Button variant="danger" size="sm" onClick={handleDeleteTask}>
                    Delete
                </Button>
            </div>
            {showAdd && (
                <AddTaskForm
                    projectId={task.projectId}
                    parentTaskId={task._id}
                    refresh={refresh}
                />
            )}

            {open &&
                task.children.map(child => (
                    <TaskNode
                        key={child._id}
                        task={child}
                        refresh={refresh}
                        level={level + 1}
                    />
                ))}
        </div>
    );
}
