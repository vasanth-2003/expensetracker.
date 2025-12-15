import express from "express"
import user from "../models/User.js"
import income from '../models/Income.js'

export const getAllIncome = async(req,res)=>{
    const userId = req.user.id 
    try {
        const userIncome = await income.find({userId}).sort({date:-1})
        console.log(userIncome.length)
        if (userIncome.lenght !== 0){
           res.status(200).json(userIncome)
        }
        else{
            res.status(400).json({message:"No Income Found!"})
        }
        
    } catch (error) {
        res.status(400).json({message:"Internal Server Error"})
        console.log(error)
    }
}

export const addIncome = async(req,res)=>{
    console.log(user)
    const userId = req.user.id
    const {amount,source} = req.body
    console.log(userId,amount,source)
    if (!amount || !source) return (res.status(400).json({message:"All Fields are required"}))
    try {
        const newIncome = new income({
            userId,
            amount,
            source
        })
        console.log(newIncome)
        await newIncome.save()
        res.status(200).json(newIncome)
    } catch (error) {
        return res.status(500).json({message:"Internal Server Error"})
        
    }
}

export const deleteIncome = async(req,res)=>{
    const {id} = req.params
    console.log(id)
    try {
        await income.findByIdAndDelete(id)
        res.status(200).json({message:"Income Deleted Successfully"})
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal Server Error"})
    }
}