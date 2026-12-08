import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : {
        type : String, 
        minLength: 5,
        maxLength : 55,
        trim : true,
        required : true
    },
    email : {
        type : String, 
        unique : true,
        trim : true,
        required : true
    },
    password : {
        type : String,
        required : true,
        minLength : 8
    }
})

const User = mongoose.model("User", userSchema);
export default User;