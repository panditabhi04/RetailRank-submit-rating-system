import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import db from "../database/index.js";


// SIGNUP CONTROLLER


export const signup = async (req, res) => {

    try {

        const { name, email, password, address, role } = req.body;

        // Validate Fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Check Existing User
        const [existingUser] = await db.execute(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (existingUser.length > 0) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        // Insert User
        const [result] = await db.execute(
            `INSERT INTO users
    (name, email, password, address, role)
    VALUES (?, ?, ?, ?, ?)`,
            [
                name,
                email,
                hashedPassword,
                address,
                role || "user"
            ]
        );

        // Response
        return res.status(201).json({
            success: true,
            message: "Signup successful",
            user: {
                id: result.insertId,
                name,
                email,
                address,
                role: role || "user"
            }
        });

    } catch (error) {

        console.log(
            "Error in signup:",
            error.message
        );

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// LOGIN CONTROLLER


export const login = async (req, res) => {

    try {

        const { email, password } = req.body;
        console.log("req.body : ", req.body);


        // Validate Fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find User
        const [users] = await db.execute(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        // User Not Found
        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        const user = users[0];

        // Compare Password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        // Password Wrong
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {

        console.log(
            "Error in login:",
            error.message
        );

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const updatePassword = async (req, res) => {

    try {

        const { oldPassword, newPassword } = req.body;

        const user_id = req.user.id;

        // Validation
        if (!oldPassword || !newPassword) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Get User
        const [user] = await db.query(
            "SELECT * FROM users WHERE id = ?",
            [user_id]
        );

        if (user.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Check Old Password
        const isMatch = await bcrypt.compare(
            oldPassword,
            user[0].password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Old password is incorrect"
            });
        }

        // Hash New Password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Update Password
        await db.query(
            "UPDATE users SET password = ? WHERE id = ?",
            [hashedPassword, user_id]
        );

        res.status(200).json({
            message: "Password updated successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

export const getProfile = async (req, res) => {

    try {

        return res.status(200).json({
            success: true,
            user: req.user
        });

    } catch (error) {

        console.log(
            "Error in getProfile:",
            error.message
        );

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};