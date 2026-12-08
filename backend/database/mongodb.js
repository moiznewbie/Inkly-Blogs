import mongoose from "mongoose";
import {DB_URI} from "../config/env.js";

const connectToDatabase = () =>{
    try{
        mongoose.connect(DB_URI)
        console.log("connected to database")
    }catch(error){
        next(error)
    }
}

export default connectToDatabase;