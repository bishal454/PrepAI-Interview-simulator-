//authorization middleware 
import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    //it reads the authorization header from the incoming req.
    //client sends the token inside the header.

    if (!authHeader) {
        return res.status(401).json({ message: "no token provided" });
        //if there is no token the user is not authorized.

    }

    const token = authHeader.split(" ")[1];
    //extract token after the bearer part.

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        //verify token  sign and expire.token sign by our server.

        req.user = decoded;

        //attact the decoded payload to req object .

        next();
        //move req to next middleware or route handler...
    }
    catch (error) {
        res.status(401).json({ message: "Invalid token" });
        //reject the access if token is invalid.
    }

};
export default authMiddleware;  