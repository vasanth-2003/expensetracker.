import express from "express"
const router  = express.Router()
import {getUserInfo,loginUser,registerUser} from "../controllers/authController.js"
import protect from "../middleware/authMiddleware.js"


router.get("/getuser",protect,getUserInfo)
router.post("/login",loginUser)
router.post("/signup",registerUser)

export default router