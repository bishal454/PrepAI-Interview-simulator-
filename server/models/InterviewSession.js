import mongoose from "mongoose";
//schema for interview session 


const interviewSessionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
        //each session must belong to a specfic user .


    },
    role: {
        type: String,
        required: true
        //role of the user in the interview .

    },

    difficulty: {
        type: String,
        required: true,
        //difficulty level of the interview .

    },
    questions: {
        type: String,
        required: true
    },

    currentQUestionIndex: {
        type: Number,
        default: 0
    },

    totalQuestions: {
        type: Number,
        default: 0
    },

    status: {
        type: String,
        enum: ["created", "question_generated", "in_progress", "completed"],
        default: "created"
        //current status of the session.
    },
    overallScore: {
        type: Number,
        default: 0
        //total socre of the session .


    },
},

    {
        timestamps: true
    });



const InterviewSession = mongoose.model("InterviewSession", interviewSessionSchema);

export default InterviewSession;
