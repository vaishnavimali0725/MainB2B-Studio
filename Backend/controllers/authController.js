import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// ✅ Automatically create Admin when server starts
const createDefaultAdmin = async () => {
    try {
        const existingAdmin = await User.findOne({ email: "admin@beat2beat.com" });

        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash("Admin@1234", 10);
            const adminUser = new User({
                name: "Admin",
                email: "admin@beat2beat.com",
                password: hashedPassword,
                role: "admin",
            });

            await adminUser.save();
            console.log("✅ Default admin created: admin@beat2beat.com / Admin@1234");
        } else {
            console.log("ℹ️ Admin already exists: admin@beat2beat.com");
        }
    } catch (error) {
        console.error("❌ Error creating default admin:", error);
    }
};

// ✅ Call admin creation when file loads
createDefaultAdmin();

// =============== USER REGISTRATION ===============
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashedPassword });

        res.status(201).json({ message: "User registered successfully", user });
    } catch (error) {
        res.status(500).json({ message: "Error registering user", error });
    }
};

// =============== USER LOGIN ===============
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            role: user.role, // "admin" or "client"
        });


    } catch (error) {
        res.status(500).json({ message: "Error logging in", error });
    }
};

// =============== USER LOGOUT ===============
export const logoutUser = async (req, res) => {
    res.clearCookie("token");
    res.status(200).json({ message: "Logged out successfully" });
};
