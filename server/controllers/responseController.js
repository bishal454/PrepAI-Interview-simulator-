import Response from "../models/Response.js";
import InterviewSession from "../models/InterviewSession.js";
import { evaluateAnswer } from "../services/evaluationService.js";


//add new response to session 

export const addResponse = async (req, res) => {
    const { sessionId, question, userAnswer } = req.body;
    try {
        //if session exists.

        const session = await InterviewSession.findByIdAndUpdate(sessionId, {
            status: "in-progress"
        });

        if (!session) {
            return res.status(404).json({ message: "session not found" });

            //session not found.


        }

        if (session.userId.toString() !== req.user.userId) {
            return res.status(403).json({ message: "unauthorized session access." })
            //only session owner can add responses(didnt match ).

        }
        //create response 

        const response = await Response.create({
            sessionId,
            question,
            userAnswer

        });

        //update teh sessions status

        if (session.status == "created") {
            session.status = "in-progress";
            await session.save();


        }
        res.status(201).json({ response });



    }

    catch (error) {
        res.status(500).json({ message: "failed to add response" });
        console.log(error);
    }

};

//now get all respones for the sesssion .

export const getResponses = async (req, res) => {
    const { sessionId } = req.params;

    try {
        const session = await InterviewSession.findById(sessionId);
        if (!session) {
            return res.status(404).json({ message: "session not found" });
            //session not found.


        }
        if (session.userId.toString() !== req.user.userId) {
            return res.status(403).json({ message: "Unauthorized access" });
            //only session owner can add responses(didnt match ).
        }

        const responses = await Response.find({ sessionId });
        res.json(responses);


    }
    catch (error) {
        res.status(500).json({ message: "failed to fetch responses" });
        console.log(error);
    }
};


export const submitAnswer = async (req, res) => {

    const { sessionId, question, answer } = req.body;

    //extract these from req body.(frontend send this data .)


    try {

        const evaluation = await evaluateAnswer(question, answer);


        //call ai evaluation service 


        const response = new Response({
            sessionId: sessionId,
            question: question,
            userAnswer: answer,
            technicalScore: evaluation.technicalScore,
            clarityScore: evaluation.clarityScore,
            confidenceScore: evaluation.confidenceScore,
            sentimentScore: evaluation.sentimentScore,
            overallScore: evaluation.overallScore,
            feedback: evaluation.feedback
        });
        //new mongodb document .
        //store users ans along with ai evaluation score .


        await response.save();
        await InterviewSession.findByIdAndUpdate(sessionId, {
            status: "completed"
        });

        //save to mongodb.

        res.json({
            message: "Answer evaluated successfully.",
            evaluation: evaluation
        });


    }
    catch (error) {
        res.status(500).json({
            message: "Evaluation failed"
        });
    }
};


