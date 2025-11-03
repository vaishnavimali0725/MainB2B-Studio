// ✅ Fixed Auth Middleware
import jwt from "jsonwebtoken";
import User from "../models/User.js";      // ✅ No Admin.js
import Student from "../models/Student.js"; // ✅ Student auth

/**
 * 🧑‍💼 verifyAdmin Middleware
 * Protects routes that only admins can access
 */
export const verifyAdmin = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await User.findById(decoded.id).select("-password");

    if (!admin || admin.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    req.admin = admin;
    next();
  } catch (error) {
    console.error("❌ verifyAdmin Error:", error.message);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

/**
 * 🎓 authMiddleware Middleware
 * Protects routes that only students can access
 */
export const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const student = await Student.findById(decoded.id).select("-password");

    if (!student) {
      return res.status(403).json({ message: "Access denied. Student only." });
    }

    req.student = student;
    next();
  } catch (error) {
    console.error("❌ authMiddleware Error:", error.message);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
