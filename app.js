const express=require("express")
const userRouter = require("./routes/User.route")
const placeRouter = require("./routes/place.route")
const uploadRouter = require("./routes/upload.route")
const cartRouter = require("./routes/cart.route")
const path = require("path");
const cors=require("cors")
const app=express()
app.use(express.json())
app.use(cors())
// ប្តូរពី app.use(express.static("public")) ទៅជា៖
app.use('/public', express.static(path.join(__dirname, 'public')));


app.use("/api/user",userRouter)
app.use("/api/place",placeRouter)
app.use("/api/upload",uploadRouter)
app.use("/api/cart",cartRouter)

// Global Error Handling Middleware
app.use((err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || "error";

    res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined 
    });
});

module.exports=app