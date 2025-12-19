import { Router } from "express";

import user from './user.js';
import project from './project.js';
import task from './task.js';

const router = Router();

router.use('/user', user);

router.use('/project', project);

router.use('/tasks', task);


export default router;