
const express=require('express')
const { createPlace, findAll, findById, update, remove } = require('../controller/place.controller')


const placeRouter=express.Router()

    placeRouter
    .route("/")
    .post(createPlace)
    .get(findAll)

    placeRouter
    .route("/:id")
    .get(findById)
    .patch(update)
    .delete(remove)
module.exports=placeRouter    