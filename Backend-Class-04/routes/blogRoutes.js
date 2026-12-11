import express from 'express';
import { createComment } from '../controllers/commentController.js';
import { createPost, getAllPost } from '../controllers/postController.js';
import { likePost, unlikePost } from '../controllers/likeController.js';
const blogRouter = express.Router();

blogRouter.get("/posts", getAllPost);
blogRouter.post("/posts/create", createPost);
blogRouter.post("/likes/like", likePost);
blogRouter.delete("/likes/unlike", unlikePost);
blogRouter.post("/comments/create", createComment);

export default blogRouter;