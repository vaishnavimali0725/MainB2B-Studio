import express from "express";
import { loginUser, registerUser, logoutUser, studentLogin } from "../controllers/authController.js";

const router = express.Router();

// ✅ General login (admin/client)
router.post("/login", loginUser);

// ✅ Student login
router.post("/student-login", studentLogin);

// ✅ Register new user
router.post("/register", registerUser);

// ✅ Logout
router.post("/logout", logoutUser);

export default router;
