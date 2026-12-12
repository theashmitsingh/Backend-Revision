import { Router } from "express";
import * as authController from '../controllers/authController.js'

const authRouter = Router();


authRouter.post("/register", authController.register);
authRouter.get("/get-me", authController.getMe);


export default authRouter;