const { default: mongoose, model } = require("mongoose");

const Schema=new mongoose.Schema({
    location:{
        type:String,
        required:[true,"province name is required"]
    },
    image:{
        type:String,
        required:[true,"image is required"],
        unique:true
    },
    description:{
        type:String,
        required:[true,"description is required"]
    },
    totalPlaces: {
        type: Number,
        default: 0
    },
    
    addedAt: {
        type: Date,
        default: Date.now
    }
},{
    timestamps:true
})
const Cart=mongoose.model("Cart",Schema)
module.exports=Cart