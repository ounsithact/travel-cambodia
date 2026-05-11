const { default: mongoose } = require("mongoose");

const Schema= new mongoose.Schema({
    cart:{
        type:mongoose.Types.ObjectId,
        required:[true,"cart is required"],
        ref:"Cart"
    },
    
      description: {
        type: String,
        required: [true, "សូមបញ្ចូលការពណ៌នា"]
    },
    Detail:{
        type:String,
        required:[true,"detail is required village commune district"]
    },
    category: {
        type: String,
        enum: ["ប្រវត្តិសាស្ត្រ", "ធម្មជាតិ", "កម្សាន្ត", "វប្បធម៌"],
        default: "ធម្មជាតិ"
    },
    ratingsAverage: {
        type: Number,
        default: 4.5,
        min: [1, "Rating ត្រូវតែលើសពី ១"],
        max: [10, "Rating មិនអាចលើសពី ៥"]
    }
},{
    timestamps:true
})
const Place=mongoose.model("Place",Schema)
module.exports=Place