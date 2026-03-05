import { generateReport } from "../services/reportService.js";

//controller to generate report


export const getInterviewReport = async (req, res) => {
    const { sessionId } = req.params;
    try {
        //call report srvice ..
        const report = await generateReport(sessionId);
        res.json({
            message: " interview report generated successfully",
            report
        });
    }
    catch (error) {
        res.status(500).json({ message: "failed to generate report" });
    }
};  