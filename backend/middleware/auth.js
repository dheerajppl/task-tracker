import { jwtVerify } from "../utils/helper.js";

export const auth = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) return res.status(401).json({
            success: false,
            message: "Access denied. No token provided.",
        });
        let payload = await jwtVerify(token)
        if (!payload) return res.status(401).json({
            success: false,
            message: "Invalid or expired token.",
        });
        req.user = payload
        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token.",
        })
    }
}