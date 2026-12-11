import express from 'express';
import { createBlog, deleteBlog, getAllBlogs, getBlogById, updateBlog } from '../controllers/blogControllers.js';

const router = express.Router();

router.post("/create-blog", createBlog);
router.get("/get-all-blogs", getAllBlogs);
router.get("/get-blog/:id", getBlogById);
router.put("/update-blog/:id", updateBlog);
router.delete("/delete-blog/:id", deleteBlog);

export default router;