import express from "express";
import {
  getInstructors,
  addInstructor,
  updateInstructor,
  deleteInstructor,
} from "../controllers/instructorController.js";

const router = express.Router();

// Get all instructors
router.get("/", getInstructors);

// Add new instructor
router.post("/", addInstructor);

// Update instructor
router.put("/:id", updateInstructor);

// Delete instructor
router.delete("/:id", deleteInstructor);

export default router;
