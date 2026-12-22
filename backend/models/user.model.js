import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    clerkId:{
        type: String,
        required: true,
        unique: true
    },

    email:{
        type: String,
        required: true,
        unique: true
    },

    fullname:{
        type: String,
        required: true,
        unique: true
    },


    profilepic:{
        type: String,
        default: ""
    },
},{timestamps: true})

export const User = mongoose.model("User",userSchema)

