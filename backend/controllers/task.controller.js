import mongoose from "mongoose";
import db from "../models/index.js";

const createTask = async (req, res) => {
    try {
        const { title, description, status, projectId, parentTaskId } = req.body;
        if (!req.body || !title || !projectId ) {
            const error = new Error("Title, Project ID are required");
            error.status = 400;
            throw error;
        }
        const task = await db.Task.create({
            title,
            description,
            status,
            projectId,
            parentTaskId: parentTaskId || null,
        });
        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });
    }
    catch (error) {
        console.log("Error in Creating task", error.message)
        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Creating task failed"
        })
    }
}


const getTaskById = async (req, res) => {
    try {
        const projectId = req.params.projectId;
        const task = await db.Task.find({
            projectId: new mongoose.Types.ObjectId(projectId),
        });
        if (!task) {
            const error = new Error("Task not found");
            error.status = 404;
            throw error;
        }
        return res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        console.log("Error in Getting task by ID", error.message)
        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Getting task failed"
        })
    }
}

const deleteTaskWithChildren = async (taskId) => {
    const children = await db.Task.find({ parentTaskId: taskId });

    for (const child of children) {
        await deleteTaskWithChildren(child._id);
    }

    await db.Task.findByIdAndDelete(taskId);
};

const deleteTask = async (req, res) => {
    try {
        const taskId = req.params.id;

        const task = await db.Task.findById(taskId);
        if (!task) {
            const error = new Error("Task not found");
            error.status = 404;
            throw error;
        }

        await deleteTaskWithChildren(taskId);

        return res.status(200).json({
            success: true,
            message: "Task and its subtasks deleted successfully",
        });

    } catch (error) {
        console.log("Error in Deleting task:", error.message);
        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Deleting task failed",
        });
    }
};

export default {
    createTask,
    getTaskById,
    deleteTask
};