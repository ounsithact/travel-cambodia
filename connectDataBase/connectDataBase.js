const  mongoose  = require("mongoose")

const connectToDataBase= async()=>{
    try {
          await mongoose.connect(process.env.MONGO_URI)
          console.log("connected dataBase")
    } catch (error) {
        console.log("connect dataBase error",error)
    }
  
}
module.exports=connectToDataBase