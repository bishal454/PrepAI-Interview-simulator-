import Response from "../models/Response.js";

//service is responsible for  summary report .



export const generateReport = async (sessionId) => {
    //
    //find all response belonging to the session id..
    const response = await Response.find({ sessionId });


    if (response.length == 0) {
        throw new Error("no response foind for this session.")

    }

    //calculate avg .
    let totalTechnical = 0;
    let totalClarity = 0;
    let totalConfidence = 0;
    let totalSentiment = 0;
    let totalOverall = 0;

    response.forEach(r => {
        totalTechnical += r.technicalScore;
        totalClarity += r.clarityScore;
        totalConfidence += r.confidenceScore;
        totalSentiment += r.sentimentScore;
        totalOverall += r.overallScore;
    });
    //addd all socres/
    //total length of response

    const count = response.length;


    const avgTechnical = totalTechnical / count;
    const avgClarity = totalClarity / count;
    const avgConfidence = totalConfidence / count;
    const avgSentiment = totalSentiment / count;
    const avgOverall = totalOverall / count;

    let level;

    if (overallScore >= 7) {
        level = "Excellent";
    }
    else if (overallScore >= 5) {
        level = "Good";
    }
    else if (overallScore >= 3) {
        level = "Average";
    }
    else {
        level = "Needs Improvement";
    }

    return {
        avgTechnical,
        avgClarity,
        avgConfidence,
        avgSentiment,
        avgOverall,
        level
    };





};
