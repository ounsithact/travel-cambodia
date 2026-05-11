const express=require("express")
const { createCart, findAll, findById, update, remove } = require("../controller/cart.controller")

const cartRouter=express.Router()
    cartRouter
        .route("/")
        .post(createCart)
        .get(findAll)
    cartRouter
        .route("/:id")
        .get(findById)
        .patch(update)    
        .delete(remove)
module.exports=cartRouter        