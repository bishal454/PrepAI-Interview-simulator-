import express from "express";
import { sessionAnalytics } from "../controllers/analyticsController.js";
import authMiddleware from "../middleware/authMiddleware.js";
const router = express.Router();

router.get("/session/:sessionId", authMiddleware, sessionAnalytics);

export default router;