import jwt from "jsonwebtoken"
import user from "../models/User.js"

const generateToken = (id)=>{
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"1h"})
}


export const getUserInfo = async(req,res)=>{
    const owner = await user.findById(req.user.id).select("-password")
    if (!owner) return res.status(400).json({message:"User Not Found!"})
    try {
        res.status(200).json({owner})
    } catch (error) {
        console.log(error)
    }
}

export const loginUser = async(req,res)=>{
    const {email,password} = req.body
    console.log(email,password)
    if (!email || !password) return res.status(400).json({meassage:"All the fields are required"})

    try {
        const existuser = await user.findOne({email}) 
        
        if (!existuser || !(await existuser.comparePassword(password))) return res.status(400).json({meassage:"Invalid User Credential"})
        return res.status(200).json({id:existuser._id,existuser,token:generateToken(existuser._id)})
        } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Error While Login"})
        
    }
}

export const registerUser = async(req,res)=>{
    const {name,email,password} = req.body
    console.log(name,email,password,user)
    if (!name || !email || !password){
        return res.status(400).json({meassage:"All the fields are required"})
    }

    try {
        const existingUser = await user.findOne({email})
        console.log("is",existingUser)
        if (existingUser) return res.status(400).json({meassage:"Email already Exists"})
        const newUser = await user.create({
            name,
            email,
            password,
    })
       return res.status(201).json({id:newUser._id,newUser,token:generateToken(newUser._id)})
        // console.error("this is eoor")
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Error On Registring",error:error.meassage})
    }
}