import express from "express"
import user from "../models/User.js"
import expense from '../models/Expense.js'

export const getAllExpense = async(req,res)=>{
    const userId = req.user.id 
    try {
        const userExpense = await expense.find({userId}).sort({date:-1})
       
        if (userExpense.lenght !== 0){
           res.status(200).json(userExpense)
        }
        else{
            res.status(400).json({message:"No Exepense Found!"})
        }
        
    } catch (error) {
        res.status(400).json({message:"Internal Server Error"})
        console.log(error)
    }
}

export const addExpense = async(req,res)=>{

    const userId = req.user.id
    const {amount,category} = req.body

    if (!amount || !category) return (res.status(400).json({message:"All Fields are required"}))
    try {
        const newExpense = new expense({
            userId,
            amount,
            category
        })
        
        await newExpense.save()
        res.status(200).json(newExpense)
    } catch (error) {
        return res.status(500).json({message:"Internal Server Error"})
        
    }
}

export const deleteExpense = async(req,res)=>{
    const {id} = req.params

    try {
        await expense.findByIdAndDelete(id)
        res.status(200).json({message:"Expense Deleted Successfully"})
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:"Internal Server Error"})
    }
}