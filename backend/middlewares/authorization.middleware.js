import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { JWT_SECRET } from "../config/env.js";

const authorizationMiddleware = (req, res, next) => {
    try{
        let token = req.cookies.token;
        if(!token){
            return res.status(401).json({message : "Please Sign In first", success : false});
        }
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded
        console.log(req.user)
        next();
    }catch(error){
        console.log("error occurred");
    }
}
export default authorizationMiddleware;