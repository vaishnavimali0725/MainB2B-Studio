import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Student from "../models/Student.js";

// ✅ Create default admin at startup
const createDefaultAdmin = async () => {
  try {
    const admin = await User.findOne({ email: "admin@beat2beat.com" });
    if (!admin) {
      const hashedPassword = await bcrypt.hash("Admin@1234", 10);
      const newAdmin = new User({
        name: "Admin",
        email: "admin@beat2beat.com",
        password: hashedPassword,
        role: "admin",
      });
      await newAdmin.save();
      console.log("✅ Default Admin Created: admin@beat2beat.com / Admin@1234");
    } else {
      console.log("ℹ️ Default Admin Already Exists");
    }
  } catch (error) {
    console.error("❌ Error creating admin:", error.message);
  }
};
createDefaultAdmin();

// ✅ Register new user
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword, role: "client" });
    await user.save();

    res.status(201).json({ message: "User registered successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
};

// ✅ Login (Admin / General)
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "7d" }
    );

    res.status(200).json({ success: true, message: "Login successful", token, role: user.role });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};

// ✅ Student Login
export const studentLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const student = await Student.findOne({ email });
    if (!student) return res.status(404).json({ message: "Student not found" });

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: student._id, role: "student" },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "2h" }
    );

    res.status(200).json({
      success: true,
      message: "Student login successful",
      token,
      student: { id: student._id, name: student.name, email: student.email },
    });
  } catch (error) {
    console.error("❌ Student login error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ✅ Logout
export const logoutUser = async (req, res) => {
  res.status(200).json({ message: "Logged out successfully" });
};
