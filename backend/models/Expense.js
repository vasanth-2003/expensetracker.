import mongoose from "mongoose"

const expenseSchema = new mongoose.Schema(
    {
        userId:{type:mongoose.Schema.Types.ObjectId, ref:"user",required:true},
        amount:{type:Number,required:true},
        category:{type:String,required:true},
        date:{type:Date,default:Date.now}
    },{timestamp:true}
)

export default mongoose.model("expense",expenseSchema)