import express from "express";
import {
  getAttendanceRecords,
  markAttendance,
  updateAttendance,
  deleteAttendance,
} from "../controllers/attendanceController.js";

const router = express.Router();

router.get("/", getAttendanceRecords);
router.post("/", markAttendance);
router.put("/:id", updateAttendance);
router.delete("/:id", deleteAttendance);

export default router;
