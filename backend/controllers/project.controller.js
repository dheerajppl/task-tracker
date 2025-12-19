import db from "../models/index.js";
const createProject = async (req, res) => {
    try {
        if (!req.body || !req.body.name || !req.body.description) {
            const error = new Error("Name and Description are required");
            error.status = 400;
            throw error;
        }
        const project = await db.Project.create({
            ...req.body,
            createdBy: req.user.id
        });
        return res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });
    } catch (error) {
        console.log("Error in Creating project", error.message)
        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Creating project failed"
        })
    }
}

const getProjects = async (req, res) => {
    try {
        const projects = await db.Project.find({ createdBy: req.user.id });
        return res.status(200).json({
            success: true,
            data: projects
        });
    } catch (error) {
        console.log("Error in Getting projects", error.message)
        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Getting projects failed"
        })
    }
}

const getProjectById = async (req, res) => {
    try {
        const projectId = req.params.id;
        const project = await db.Project.findById(projectId);
        if (!project) {
            const error = new Error("Project not found");
            error.status = 404;
            throw error;
        }
        return res.status(200).json({
            success: true,
            data: project
        });
    } catch (error) {
        console.log("Error in Getting project by ID", error.message)
        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Getting project failed"
        })
    }
}

const deleteProject = async (req, res) => {
    try {
        const projectId = req.params.id;
        await db.Task.deleteMany({ projectId })
        const deletedProject = await db.Project.findByIdAndDelete(projectId);
        if (!deletedProject) {
            const error = new Error("Project not found");
            error.status = 404;
            throw error;
        }
        return res.status(200).json({
            success: true,
            message: "Project deleted successfully",
        });
    } catch (error) {
        console.log("Error in Deleting project", error.message)
        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Deleting project failed"
        })
    }
}

export default {
    createProject,
    getProjects,
    getProjectById,
    deleteProject
};