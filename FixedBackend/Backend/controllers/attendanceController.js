import Attendance from "../models/Attendance.js";

/**
 * ======================================
 * 🧠 ATTENDANCE CONTROLLER
 * ======================================
 */

// ✅ Get all attendance records
export const getAttendanceRecords = async (req, res) => {
  try {
    const records = await Attendance.find().sort({ createdAt: -1 });
    res.status(200).json(records);
  } catch (error) {
    console.error("❌ Error fetching attendance:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ Mark attendance (add new record)
export const markAttendance = async (req, res) => {
  try {
    const { studentId, date, status, instructor } = req.body;

    const newRecord = new Attendance({
      studentId,
      date,
      status,
      instructor,
    });

    await newRecord.save();
    res.status(201).json(newRecord);
  } catch (error) {
    console.error("❌ Error marking attendance:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// ✅ Update attendance record
export const updateAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedRecord = await Attendance.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedRecord)
      return res.status(404).json({ message: "Attendance record not found" });

    res.status(200).json(updatedRecord);
  } catch (error) {
    console.error("❌ Error updating attendance:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// ✅ Delete attendance record (missing export fixed)
export const deleteAttendance = async (req, res) => {
  try {
    const { id } = req.params;
    const record = await Attendance.findByIdAndDelete(id);

    if (!record)
      return res.status(404).json({ message: "Attendance record not found" });

    res.status(200).json({ message: "Attendance record deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting attendance:", error.message);
    res.status(500).json({ message: error.message });
  }
};
