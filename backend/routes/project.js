import { Router } from "express";

const router = Router();

import { auth } from "../middleware/auth.js";

import projectController from "../controllers/project.controller.js";

router.post("/", auth, projectController.createProject);

router.get("/", auth, projectController.getProjects);

router.get("/:id", auth, projectController.getProjectById);

router.delete("/:id", auth, projectController.deleteProject);


export default router;