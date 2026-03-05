import { getNextQuestion } from "../services/interviewService.js";

//controlller to fetch the next quwestions 


export const nextQuestion = async (req, res) => {

    const { sessionId } = req.params;
    try {
        const question = await getNextQuestion(sessionId);

        if (!question) {
            return res.json({
                message: "interview completed"
            });
        }
        //no questions left 

        //return the next question 
        res.json({ question });


    }
    catch (error) {
        res.status(500).json({
            message: "failed to fetch next question"
        });
    }
};
