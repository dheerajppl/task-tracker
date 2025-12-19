import db from "../models/index.js";
import { bcryptCompare, bcryptHash, jwtSign } from "../utils/helper.js";

const userRegister = async (req, res) => {
    try {
        if (!req.body || !req.body.email || !req.body.password) {
            const error = new Error("Email and Password are required");
            error.status = 400;
            throw error;
        }
        const user = await db.User.findOne({ email: req.body.email.toLowerCase() });
        if (user) {
            const error = new Error("Email already in use");
            error.status = 409;
            throw error;
        }
        req.body.password = bcryptHash(req.body.password);
        await db.User.create(req.body);
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
        });

    } catch (error) {
        console.log("Error in register user", error.message)
        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Registration failed"
        })
    }
}

const userLogin = async (req, res) => {
    try {
        if (!req.body.email || !req.body.password) {
            const error = new Error("Email and Password are required");
            error.status = 400;
            throw error;
        }
        const user = await db.User.findOne({ email: req.body.email.toLowerCase() });
        if (!user) {
            const error = new Error("Invalid email or password");
            error.status = 401;
            throw error;
        }
        const isPasswordValid = await bcryptCompare(req.body.password, user.password);
        if (!isPasswordValid) {
            const error = new Error("Invalid email or password");
            error.status = 401;
            throw error;
        }
        const tokenPayload = {
            id: user._id,
            email: user.email,
        };
        const accessToken = await jwtSign(tokenPayload, '1d');
        const payload = { accessToken, userId: user._id, email: user.email };
        return res.status(200).json({
            success: true,
            data: payload
        });
    } catch (error) {
        console.log("Error in user login", error.message)
        return res.status(error.status || 500).json({
            success: false,
            message: error.message || "Login failed"
        })
    }
}



export default {
    userRegister,
    userLogin,
}