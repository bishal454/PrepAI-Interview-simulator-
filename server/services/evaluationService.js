import model from "../config/aiConfig.js";



export const evaluateAnswer = async (question, answer) => {

    const prompt = `
    You are an expert technical interviewer.
    
    Evaluate the fillowing ans.

    Questions :${question}.

    answer:${answer}.

    Score the answer from 0 to 10 in these categories:
technicalScore
clarityScore
confidenceScore
sentimentScore
overallScore

Return strictly JSON format like:

{
 "technicalScore": number,
 "clarityScore": number,
 "confidenceScore": number,
  "sentimentScore":number,
  "overallScore":"technicalScore" + 
  "clarityScore"+"confidenceScore"+"sentimentScore/4"
 "feedback": "short explanation"
}


    `;

    //in this way gemini evaluate the answer .

    const result = await model.generateContent(prompt);
    //generate the evaluation output .

    let text = result.response.text();

    // Clean markdown backticks if present
    if (text.startsWith("```")) {
        text = text.replace(/```json|```/g, "").trim();
    }

    //api return the a response obj that contain the generated text.

    try {

        const evaluation = JSON.parse(text);
        //convert JSON string into Js obj(array).

        if (typeof evaluation.overallScore === 'string') {
            evaluation.overallScore = parseFloat(evaluation.overallScore);
        }

        return evaluation;


    }
    catch (error) {
        return {
            technicalScore: 0,
            clarityScore: 0,
            confidenceScore: 0,
            sentimentScore: 0,
            feedback: "evaluation parsing failed"
        };
        //return fallback if json fails.


    }

};


