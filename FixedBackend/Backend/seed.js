// seed.js — populate demo data for Admin Dashboard & pages
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import AdminUser from "./models/AdminUser.js";
import Student from "./models/Student.js";
import Instructor from "./models/Instructor.js";
import Fee from "./models/Fee.js";
import Expense from "./models/Expense.js";
import Attendance from "./models/Attendance.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/b2bstudio";

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB Connected");

    // Clean old data
    await Promise.all([
      AdminUser.deleteMany(),
      Student.deleteMany(),
      Instructor.deleteMany(),
      Fee.deleteMany(),
      Expense.deleteMany(),
      Attendance.deleteMany(),
    ]);

    console.log("🧹 Old data cleared");

    // Default Admin
    const adminEmail = process.env.ADMIN_EMAIL || "admin@beat2beat.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
    const hash = await bcrypt.hash(adminPassword, 10);
    await AdminUser.create({ email: adminEmail, password: hash, role: "admin" });
    console.log("👑 Default Admin Created:", adminEmail);

    // Sample Students
    const students = await Student.insertMany([
      {
        name: "Priya Sharma",
        email: "priya@email.com",
        phone: "9876543210",
        batch: "Zumba Basic",
        joinDate: new Date("2024-01-15"),
        feeAmount: 2500,
        course: "Zumba",
      },
      {
        name: "Raj Kumar",
        email: "raj@email.com",
        phone: "9876543211",
        batch: "Yoga Advanced",
        joinDate: new Date("2024-02-10"),
        feeAmount: 2000,
        course: "Yoga",
      },
      {
        name: "Anjali Mehta",
        email: "anjali@email.com",
        phone: "9876543212",
        batch: "Ladies Dance",
        joinDate: new Date("2024-03-05"),
        feeAmount: 3000,
        course: "Dance",
      },
      {
        name: "Suresh Patel",
        email: "suresh@email.com",
        phone: "9876543213",
        batch: "Professional",
        joinDate: new Date("2024-01-20"),
        feeAmount: 4000,
        course: "Pro Dance",
      },
    ]);

    console.log(`👩‍🎓 ${students.length} Students added`);

    // Sample Instructors
    const instructors = await Instructor.insertMany([
      {
        name: "Sarah Johnson",
        email: "sarah@beat2beat.com",
        specialty: ["Hip Hop", "Contemporary"],
        experience: "8 years",
        rating: 4.9,
        students: 245,
        status: "active",
        avatar: "👩‍💃",
        joinDate: new Date("2022-03-15"),
        classes: 12,
      },
      {
        name: "Marcus Chen",
        email: "marcus@beat2beat.com",
        specialty: ["Ballet", "Jazz"],
        experience: "12 years",
        rating: 4.8,
        students: 189,
        status: "active",
        avatar: "👨‍🎓",
        joinDate: new Date("2021-08-22"),
        classes: 8,
      },
      {
        name: "Elena Rodriguez",
        email: "elena@beat2beat.com",
        specialty: ["Salsa", "Bachata"],
        experience: "6 years",
        rating: 4.7,
        students: 167,
        status: "active",
        avatar: "👩‍🦰",
        joinDate: new Date("2023-01-10"),
        classes: 6,
      },
    ]);

    console.log(`🧑‍🏫 ${instructors.length} Instructors added`);

    // Fees
    const today = new Date().toISOString().split("T")[0];
    const fees = await Fee.insertMany([
      {
        studentId: students[0]._id,
        studentName: students[0].name,
        batch: students[0].batch,
        amount: 2500,
        dueDate: "2025-11-10",
        status: "pending",
        phone: students[0].phone,
      },
      {
        studentId: students[1]._id,
        studentName: students[1].name,
        batch: students[1].batch,
        amount: 2000,
        dueDate: "2025-10-10",
        status: "overdue",
        phone: students[1].phone,
      },
      {
        studentId: students[2]._id,
        studentName: students[2].name,
        batch: students[2].batch,
        amount: 3000,
        dueDate: "2025-09-10",
        status: "paid",
        phone: students[2].phone,
        paymentDate: today,
        method: "GPay",
        receiptNo: "RCP000123",
      },
    ]);

    console.log(`💰 ${fees.length} Fee records created`);

    // Expenses
    const expenses = await Expense.insertMany([
      {
        category: "Studio Rent",
        description: "Monthly rental payment",
        amount: 15000,
        date: today,
        paymentMethod: "Bank Transfer",
        status: "paid",
      },
      {
        category: "Utilities",
        description: "Electricity Bill",
        amount: 2200,
        date: today,
        paymentMethod: "Cash",
        status: "paid",
      },
      {
        category: "Equipment",
        description: "New sound system",
        amount: 9500,
        date: "2025-10-15",
        paymentMethod: "Card",
        status: "pending",
      },
    ]);

    console.log(`🧾 ${expenses.length} Expenses added`);

    // Attendance
    const attendance = await Attendance.insertMany([
      {
        date: today,
        type: "instructor",
        name: "Sarah Johnson",
        status: "present",
        morningIn: "09:00 AM",
        morningOut: "12:00 PM",
        eveningIn: "04:00 PM",
        eveningOut: "08:00 PM",
      },
      {
        date: today,
        type: "student",
        name: "Priya Sharma",
        batch: "Zumba Basic",
        inTime: "06:30 PM",
        outTime: "07:30 PM",
        status: "present",
      },
      {
        date: today,
        type: "student",
        name: "Raj Kumar",
        batch: "Yoga Advanced",
        inTime: "-",
        outTime: "-",
        status: "absent",
      },
    ]);

    console.log(`📋 ${attendance.length} Attendance records created`);

    console.log("✅ All demo data seeded successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding data:", err.message);
    process.exit(1);
  }
};

seed();
