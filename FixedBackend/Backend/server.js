// 🌟 BeatToBeat Studio Backend Server
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectDB from "./configs/db.js";
// 📦 Import Routes
import studentRoutes from "./routes/StudentRoutes.js";
import instructorRoutes from "./routes/instructorRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import feeRoutes from "./routes/feeRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js";

import analyticsRoutes from "./routes/analyticsRoutes.js";

import authRoutes from "./routes/authRoutes.js"; // ✅ Authentication routes

// 🧩 Import Models
import User from "./models/User.js";

// ⚙️ Load Environment Variables
dotenv.config();

// ====================
// Connect to MongoDB
// ====================
//await connectDB();


const app = express();
const PORT = process.env.PORT || 4000;

// ====================
// 🔧 Middleware Setup
// ====================
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"], // React frontend ports
    credentials: true,
  })
);

// ====================
// 🧠 Default Users Setup
// ====================
const createDefaultUsers = async () => {
  try {
    const adminEmail = "admin@beat2beat.com";
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash("Admin@123", 10);
      await User.create({
        name: "Super Admin",
        email: adminEmail,
        password: hashedPassword,
        role: "admin",
      });
      console.log(`✅ Default Admin Created: ${adminEmail}`);
    } else {
      console.log(`ℹ️ Admin Already Exists: ${existingAdmin.email}`);
    }

    const defaultStudents = [
      { name: "John Doe", email: "john@student.com" },
      { name: "Sara Smith", email: "sara@student.com" },
      { name: "Alex Lee", email: "alex@student.com" },
      { name: "Priya Patel", email: "priya@student.com" },
      { name: "Rahul Kumar", email: "rahul@student.com" },
    ];

    for (const student of defaultStudents) {
      const existingStudent = await User.findOne({ email: student.email });
      if (!existingStudent) {
        const hashedPassword = await bcrypt.hash("Student@123", 10);
        await User.create({
          name: student.name,
          email: student.email,
          password: hashedPassword,
          role: "client",
        });
        console.log(`👩‍🎓 Default Student Created: ${student.email}`);
      }
    }

    console.log("🎓 Default User Setup Complete");
  } catch (error) {
    console.error("❌ Error Creating Default Users:", error.message);
  }
};

// ====================
// 🧩 MongoDB Connection
// ====================
mongoose
  .connect(process.env.MONGODB_URL || process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("✅ MongoDB Connected Successfully");
    await createDefaultUsers();
  })
  .catch((error) => {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
  });

// ====================
// 🌐 Route Configuration
// ====================
app.get("/", (req, res) => res.send("🎯 BeatToBeat Backend API is Running"));

app.use("/api/auth", authRoutes);

app.use("/api/students", studentRoutes);
app.use("/api/instructors", instructorRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/analytics", analyticsRoutes);

// ====================
// 🚀 Start Server
// ====================
app.listen(PORT, () =>
  console.log(`🚀 Server is Live at: http://localhost:${PORT}`)
);
