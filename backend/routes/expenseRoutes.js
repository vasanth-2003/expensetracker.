import express from "express"
import {getAllExpense,addExpense,deleteExpense} from "../controllers/expenseController.js"
import protect from "../middleware/authMiddleware.js"
const router = express.Router()

router.get("/get",protect,getAllExpense)
router.post("/add",protect,addExpense)
router.delete("/delete/:id",protect,deleteExpense) 

export default router