import express from "express";
import { register, login, getProfile } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js"; // Import middleware


const router = express.Router();

//register route
router.post("/register", register);

//login route
router.post("/login", login);

// Add this line to create the profile route
router.get("/profile", authMiddleware, getProfile);

export default router;  
