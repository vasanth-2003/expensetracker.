import mongoose from "mongoose";

const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL,{})
        console.log("Mongo DB connected Sucessfully")
    } catch (err) {
        console.log("internal DB error",err)
        process.exit(1)
    }
}

export default connectDB