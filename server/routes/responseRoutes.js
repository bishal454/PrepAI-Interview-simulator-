import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { addResponse, getResponses } from "../controllers/responseController.js";
import { submitAnswer } from "../controllers/responseController.js";
const router = express.Router();

/*
POST /api/responses
*/
router.post("/", authMiddleware, addResponse);

/*
GET /api/responses/:sessionId
*/
router.get("/:sessionId", authMiddleware, getResponses);


router.post("/submit-answer", authMiddleware, submitAnswer);
// route for submitting ans .


export default router;