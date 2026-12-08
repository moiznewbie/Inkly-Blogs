import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import {JWT_SECRET, JWT_EXPIRES_IN} from "../config/env.js";
import User from "../models/user.model.js";

export const signUp = async (req, res) =>{
    try{
        const { name , email , password } = req.body;
        const userExists = await User.findOne({email});
        
        if(userExists){
            return res.status(409).json({success : false, message : "User Already Exists"});
            
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = await User.create({name, email, password : hashedPassword});
        console.log(`user created successfully user : ${newUser}`)
        const token = jwt.sign({userId : newUser._id}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});

        res.cookie("token", token, {
            httpOnly : true, 
            maxAge : 24 * 60 * 60 *1000,
        });

        return res.status(201).json({
            success : true,
            message : "User Created Successfully",
            data : {
                token,
                newUser
            }
        })
    } catch(error){
        console.log(`Following error occurred : ${error}`);
    }
}

export const signIn = async (req, res) =>{
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!user) {
            return res.status(404).json({success : false, message : "User Does Not Exist"});
        }
        const correctPassword = await bcrypt.compare(password, user.password);

        if(!correctPassword){
            return res.status(401).json({success : false, message : "Incorrect Password, Please Try Again"});
        }
        const token = jwt.sign({userId : user.id}, JWT_SECRET, {expiresIn : JWT_EXPIRES_IN}) ;
        res.cookie("token", token, {
            httpOnly : true, 
            maxAge : 24 * 60 * 60 *1000,
        });
        
        res.status(200).json({success : true, data : {user}, message : "User Logged In Successfully", token : token})
    }catch(error) {
        console.log(`following error occurred : ${error}`)
    }
}