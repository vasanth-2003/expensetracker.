import express from "express"
import protect from "../middleware/authMiddleware.js"
import dashboardData from "../controllers/dashboardController.js"

const router = express.Router()

router.get("/get",protect,dashboardData)


export default router