const mongoose = require("mongoose");

const Schema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true, "userName is required"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    }
}, { timestamps: true });


const User =mongoose.model("User",Schema);
module.exports=User