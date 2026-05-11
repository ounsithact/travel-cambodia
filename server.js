const dotenv=require("dotenv")
dotenv.config({path:"./config.env"})

const app=require("./app")
const connectToDataBase = require("./connectDataBase/connectDataBase")
const port=process.env.PORT || 5000

connectToDataBase() 

app.listen(port,()=>{
    console.log(`server running on http://localhost${port}`)
})