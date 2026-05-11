
const express=require("express")
const { createUser, findAllUser, findById, update, remove } = require("../controller/User.controller")

const userRouter=express.Router()

    userRouter
        .route("/")
        .post(createUser)
        .get(findAllUser)

    userRouter
    .route("/:id")
    .get(findById)
    .patch(update)
    .delete(remove)
module.exports=userRouter        