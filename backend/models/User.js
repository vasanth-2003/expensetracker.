import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const userScheme = new mongoose.Schema(
    {
        name:{type:String,required:true},
        email:{type:String,required:true,unique:true},
        password:{type:String,required:true}
    },
    {timestamps:true}
)

userScheme.pre("save", async function (){
    if (!this.isModified("password")) return 
    this.password = await bcrypt.hash(this.password,10);
    // next()
})

userScheme.methods.comparePassword = async function (usePassword) {
    return await bcrypt.compare(usePassword,this.password)
}

export default mongoose.model("user",userScheme)