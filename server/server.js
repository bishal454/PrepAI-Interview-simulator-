import dotenv from "dotenv";
dotenv.config();
// load environment variable from .env file

//import express framework 
import express from "express";

// import cors middleware 
import cors from "cors";

//import db connection function 
import connectDB from "./config/db.js";

//imports routes
import authRoutes from "./routes/authRoutes.js";

//import session routes 
import sessionRoutes from "./routes/sessionRoutes.js";

//import response routes
import responseRoutes from "./routes/responseRoutes.js";

//import analytics routes
import analyticsRoutes from "./routes/analyticsRoutes.js";

//import interview route 
import interviewRoutes from "./routes/interviewRoutes.js";

//import report route
import reportRoutes from "./routes/reportRoutes.js";



//create express app
const app = express();

//connect that app to mongodb
connectDB();

//enable cors globally
app.use(cors());

//enable json body parsing
app.use(express.json());

//register routes
app.use("/api/auth", authRoutes);

//register session routes
app.use("/api/session", sessionRoutes);

app.use("/api/responses", responseRoutes);

//register analytics routes
app.use("/api/analytics", analyticsRoutes);

//register interview routes
app.use("/api/interview", interviewRoutes);

//register report routes
app.use("/api/report", reportRoutes);

//test server health
app.get("/", (req, res) => {
    res.send("interviewIQ Backend Running");

});


// //port no
const PORT = process.env.PORT || 5000;

// atart to listen  on port

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);

});


