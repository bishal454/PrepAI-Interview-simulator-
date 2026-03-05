import InterviewSession from "../models/InterviewSession.js";
//service managing interview progress.


//get the next questions for the user 

export const getNextQuestion = async (sessionId) => {
    const session = await InterviewSession.findById(sessionId);

    if (!session) {
        throw new Error("Session not found");

    }
    const index = session.currentQUestionIndex;
    if (index >= session.totalQuestions) {
        session.status = "completed";

        await session.save();

        return null;

        //no ques left ot ans.
    }

    const question = session.questions[index];

    session.currentQuestionIndex++;

    await session.save();

    return question;


}