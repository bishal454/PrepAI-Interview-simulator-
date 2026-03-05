import { getsessionAnalytics } from "../services/analyticsServices.js";


export const sessionAnalytics = async (req, res) => {

    const { sessionId } = req.params;

    try {
        const stats = await getsessionAnalytics(sessionId);

        res.json(stats);


    }
    catch (error) {
        res.status(500).json({ message: "failed to calculate stats" });

    }
};