import express from "express";
import { getInterviewReport } from "../controllers/reportController.js";
import authMiddleware from "../middleware/authMiddleware.js";
const router = express.Router();


//route to get the report
router.get("/report/:sessionId", authMiddleware, getInterviewReport);

export default router;  