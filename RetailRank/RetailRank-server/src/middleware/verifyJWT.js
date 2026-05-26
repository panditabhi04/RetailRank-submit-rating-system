import jwt from "jsonwebtoken";
import db from "../database/index.js";

const verifyJWT = async (req, res, next) => {

    try {

        let token;

        const authHeader = req.headers.authorization;

        if (
            authHeader &&
            authHeader.startsWith("Bearer ")
        ) {
            token = authHeader.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized request"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Get User
        const [users] = await db.execute(
            "SELECT id, name, email, role FROM users WHERE id = ?",
            [decoded.id]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        req.user = users[0];

        next();

    } catch (error) {

        console.log(
            "Error in verifyJWT:",
            error.message
        );

        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }
};

export default verifyJWT;