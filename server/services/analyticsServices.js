import Response from "../models/Response.js";


//calculate interview performance statistics
//used for dashboard.

export const getsessionAnalytics = async (sessionId) => {
    const stats = await Response.aggregate([
        {
            $match: { sessionId: sessionId }
        },
        {
            $group: {
                _id: "$sessionId",
                avgTechnical: { $avg: "$technicalScore" },
                avgClarity: { $avg: "$clarityScore" },
                avgConfidence: { $avg: "$confidenceScore" },
                avgSentiment: { $avg: "$sentimentScore" },
                avgOverall: { $avg: "$overallScore" },
                totalQuestions: { $sum: 1 }
            }
        }

    ]);
    return stats[0] || {};

};
