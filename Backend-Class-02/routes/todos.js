import express from 'express';
const router = express.Router();

import { createTodo } from '../controllers/createTodo.js';

router.post("/create-todo", createTodo);

export default router;