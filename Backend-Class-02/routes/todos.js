import express from 'express';
const router = express.Router();

import { createTodo } from '../controllers/createTodo.js';
import { getAllTodo, getTodoById } from '../controllers/getAllTodo.js';
import { updateTodo } from '../controllers/updateTodo.js';
import { deleteTodo } from '../controllers/deleteTodo.js';

router.post("/create-todo", createTodo);
router.get("/get-all-todo", getAllTodo);
router.get("/get-todo/:id", getTodoById);
router.put("/update-todo/:id", updateTodo);
router.delete("/delete-todo/:id", deleteTodo);

export default router;