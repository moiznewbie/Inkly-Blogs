import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const authorizationMiddleware = (req, res, next) => {
    try{
        let token
        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
            token = req.headers.authorization.split(' ');
        }
        const decoded = jwt.decode(token);
        console.log(token)
        const userId = 
        next();
    }catch(error){
        console.log("error occurred");
    }
}
export default authorizationMiddleware;