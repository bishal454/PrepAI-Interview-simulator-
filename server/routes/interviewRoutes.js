import express from "express";
import { nextQuestion } from "../controllers/interviewController.js";
import authMiddleware from "../middleware/authMiddleware.js";
const router = express.Router();


//route to get the next questions.
router.get("/next/:sessionId", authMiddleware, nextQuestion);

export default router;  