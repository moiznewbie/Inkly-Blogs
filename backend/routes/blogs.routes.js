import express from "express";
import authorizationMiddleware from "../middlewares/authorization.middleware.js";
const blogRoutes = express();

blogRoutes.get("/", authorizationMiddleware, (req, res) => {res.status(200).json({message : "hello world"})});

export default blogRoutes;