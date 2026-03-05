import express from "express";
import { generateQuestions } from "../controllers/sessionController.js";
import { createSession, getSessions } from "../controllers/sessionController.js";
import authMiddleware from "../middleware/authMiddleware.js";
const router = express.Router();

//create session route protected by auth middleware
router.post("/", authMiddleware, createSession);

//get sessions route protected by auth middleware
router.get("/", authMiddleware, getSessions);


//generate the ai interview questions 
router.post("/generate-questions", authMiddleware, generateQuestions);

export default router;