import income from "../models/Income.js";
import expense from "../models/Expense.js";

import { isValidObjectId,Types } from "mongoose";

const dashboardData = async(req,res)=>{
    try {
        const userId = req.user.id 
        const userObjectId = new Types.ObjectId(String(userId))
        const totalIncome = await income.aggregate([
            {$match:{userId:userObjectId}},
            {$group:{_id:null,total:{$sum:"$amount"}}}
        ])
        console.log("totalIncome",totalIncome,isValidObjectId(userId))
        const totalexpense = await expense.aggregate([
            {$match:{userId:userObjectId}},
            {$group:{_id:null,total:{$sum:"$amount"}}}
        ])

        const last60DaysIncomeTransaction = await income.find({
            userId,
            date: { $gte: new Date(Date.now() - (60 * 24 * 60 * 60 * 1000)) }

        }).sort({date:-1})

        const incomeLast60Days = last60DaysIncomeTransaction.reduce(
            (sum,transaction)=>sum+transaction.amount,0
        )

        const last30daysExpenseTransaction = await expense.find(
            {
                userId,
                date:{$gte:new Date(Date.now()-(30*24*60*60*1000))}
            }).sort({date:-1})

        const expenseLast30Days  = last30daysExpenseTransaction.reduce(
            (sum,transaction)=>sum+transaction.amount,0
        )
        const lastTransaction = [
            ...(await income.find({userId}).sort({date:-1}).limit(5)).map(
                (txn)=>({
                    ...txn.toObject(),
                    type:"income"
                })
            ),
            ...(await expense.find({userId}).sort({date:-1}).limit(5)).map(
                (txn)=>({
                    ...txn.toObject(),
                    type:"expense"
                })
            )
        ].sort((a,b)=>b.date-a.date)
        res.json({
            totalBalance: 
            (totalIncome[0]?.total || 0)- (totalexpense[0]?.total || 0),
            totalIncome:totalIncome[0]?.total || 0,
            totalexpense:totalexpense[0]?.total || 0,
            last30daysExpenseTransaction:{
                total:expenseLast30Days,
                transactions:last30daysExpenseTransaction,
            },
            last60DaysIncomeTransaction:{
                total:incomeLast60Days,
                transactions:last60DaysIncomeTransaction
            },
            recentTransactions:lastTransaction,  
        })
    } catch (error) {
        res.status(500).json({message:"Server Error"})
        console.log(error)
    }
}

export default dashboardData