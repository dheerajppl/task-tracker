import mongoose from "mongoose";

import dbModels from "../utils/db.models.js";
import userSchema  from "./user.model.js";
import projectSchema from "./project.model.js";
import taskSchema from "./task.model.js"

const db = {

    User: mongoose.model(dbModels.User, userSchema),
    Project: mongoose.model(dbModels.Project, projectSchema),
    Task: mongoose.model(dbModels.Task, taskSchema),
}

export default db;  