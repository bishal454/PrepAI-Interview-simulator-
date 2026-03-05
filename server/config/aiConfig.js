import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();
//allows our backend to comm with  gemini models.


//create the gemini client instance.
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

//api key authentication req to google ai server.

export const model = genAI.getGenerativeModel({
    model: "gemini-flash-latest"
});
//select the model
//api key authenticate(give access)  our server when calling ai models .
console.log("API KEY:", process.env.GEMINI_API_KEY);

//api key authenticate(give access)  our server when calling ai models .


export default model;




