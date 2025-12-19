import { Router } from "express";

const router = Router();

import { auth } from "../middleware/auth.js"
import taskController from "../controllers/task.controller.js";

router.post("/", auth, taskController.createTask);

router.get("/:projectId", auth, taskController.getTaskById);

router.delete("/:id", auth, taskController.deleteTask);



export default router;