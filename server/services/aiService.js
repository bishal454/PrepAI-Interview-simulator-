import model from "../config/aiConfig.js";

export const generateInterviewQuestions = async (role, difficulty) => {


    const prompt = `Generate 5 technical interview questions for a role ${role}.
    difficulty level:${difficulty}.
    Questions must be concise and technical and PYQ's from different companies.
    Return response strictlty as JSON array.
    Rules:
1. Questions must be technical.
2. Questions must be concise.
3. Return ONLY JSON array.

[
 "Question 1",
 "Question 2"
]

    `;

    try {
        const result = await model.generateContent(prompt);
        let text = result.response.text();

        if (text.startsWith("```")) {
            text = text.replace(/```json|```/g, "").trim();
        }
        return JSON.parse(text);
    }
    catch (error) {
        console.error("AI Service Error:", error);
        throw error; // Re-throw to be caught by the controller
    }
};