import express from "express";
import { signIn, signUp } from "../controller/auth.controller.js";
const authRouter = express();

authRouter.post('/sign-up', signUp);
authRouter.post('/sign-in', signIn);

export default authRouter;