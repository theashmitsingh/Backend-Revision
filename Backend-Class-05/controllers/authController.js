import User from "../models/userModel.js";
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import config from "../config/config.js";

export const register = async (req, res) => {
    try {
        const {username, email, password} = req.body;

        const isAlreadyRegister = await User.findOne({
            $or: [
                {username},
                {email}
            ]
        });

        if (isAlreadyRegister) {
            return res.status(409).json({
                success: false,
                message: "Username or email already exists"
            })
        }

        const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");
        const user = await User.create({username, email, password: hashedPassword});

        const token = jwt.sign({id: user._id}, config.JWT_SECRET, {expiresIn: '1d'})

        return res.status(201).json({
            success: true,
            user: user,
            token: token,
            message: "User Registered Successfully"
        })
    } catch (error) {
        console.log("Something went wrong at register user: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

export const getMe = async (req, res) => {
    try {
        const token = req.headers.authorization?.split(" ")[ 1 ];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token not found"
            })
        }

        const decoded = jwt.verify(token, config.JWT_SECRET);
        const user = await User.findById(decoded.id);

        return res.status(200).json({
            success: true,
            user: user,
            message: "User fetched successfully"
        })

    } catch (error) {
        console.log("Something went wrong at accessing date as a user: ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}
