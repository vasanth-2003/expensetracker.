import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
import incomeRoutes from "./routes/incomeRoutes.js"
import expenseRoutes from "./routes/expenseRoutes.js"
import dashboardRoutes from "./routes/dashboardRoutes.js"

const app = express()

dotenv.config()

app.use(express.json())
app.use(cors({
    origin:process.env.CLIENT_URL || "*",
    methods:["GET","PUT","POST","DELETE"],
    allowHeaders:["Content-Type", "Authorization"]
}))

app.use("/api/v1/auth",authRoutes)
app.use("/api/v1/income",incomeRoutes)
app.use("/api/v1/expense",expenseRoutes)
app.use("/api/v1/dashboard",dashboardRoutes)

const PORT = process.env.PORT || 5000
connectDB()

app.listen(PORT,()=>{
console.log("Server Starts At :http://localhost: "+PORT)
})


