import jwt from "jsonwebtoken";
import bcrypt from 'bcryptjs';


export const jwtSign = async (payload, JWT_EXPIRY) => {
    const expiresIn = JWT_EXPIRY || process.env.JWT_EXPIRY || '1d';
    return await jwt.sign(payload,
        process.env.JWT_SECRET,
        { expiresIn: expiresIn })
}

export const jwtVerify = async (token) => {
    return await jwt.verify(token, process.env.JWT_SECRET)
}


export const bcryptHash = (password) => {
    return bcrypt.hashSync(password, 10)
}

export const bcryptCompare = (password, hash) => {
    return bcrypt.compareSync(password, hash)
}

