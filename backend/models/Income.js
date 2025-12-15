import mongoose from "mongoose"

const incomeSchema = new mongoose.Schema(
    {
        userId:{type:mongoose.Schema.Types.ObjectId, ref:"user",required:true}, 
        amount:{type:Number,required:true},
        source:{type:String,required:true},
        date:{type:Date,default:Date.now}
    },
    {timestamp:true}
)

export default mongoose.model("income",incomeSchema)