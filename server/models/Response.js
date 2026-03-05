import mongoose from "mongoose";


//each session will have multiple responses(answer).

const responseSchema = new mongoose.Schema({
    sessionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "InterviewSession",
        required: true,
        //maintain the session -response realtion .
    },

    question: {
        type: String,
        required: true,
        //questions asked
    },
    userAnswer: {
        type: String,
        required: true
        //users submitted ans.
    },
    clarityScore: {
        type: Number,
        default: 0
        //users  ans score
    },

    technicalScore: {
        type: Number,
        default: 0
    },
    confidenceScore: { type: Number, default: 0 },
    sentimentScore: { type: Number, default: 0 },
    overallScore: { type: Number, default: 0 },
    feedback: { type: String }


},
    {
        timestamp: true
    });
export default mongoose.model("Response", responseSchema);
