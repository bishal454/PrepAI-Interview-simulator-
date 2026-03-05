import InterviewSession from "../models/InterviewSession.js";

import { generateInterviewQuestions } from "../services/aiService.js";

//import the ai services.

export const createSession = async (req, res) => {
    const { role, difficulty } = req.body;
    //extract role and difficulty from the request body.

    try {
        const session = await InterviewSession.create({
            userId: req.user.userId,
            //get the user id from the decoded and verified  token .


            role,
            difficulty,
            status: "created",

        });
        res.status(201).json({ session });
        //return created session onbj.

    }
    catch (error) {
        res.status(500).json({ message: "failed to create interview  session " })
    }



};
export const getSessions = async (req, res) => {

    try {
        const sessions = await InterviewSession.find({

            userId: req.user.userId
            //Each user should only see their own sessions
        });

        res.json(sessions);

    } catch (error) {
        res.status(500).json({ message: "Failed to fetch sessions" });
    }
};

export const generateQuestions = async (req, res) => {
    const { role, difficulty } = req.body;

    try {
        const questions = await generateInterviewQuestions(role, difficulty);

        res.json({
            questions

        });
    }

    catch (error) {
        console.error("Error in generateQuestions controller:", error);
        res.status(500).json({
            message: "failed to generate questions",
            error: error.message
        });
    }
};