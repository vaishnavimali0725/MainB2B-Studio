import mongoose from "mongoose";

const feeSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
    studentName: String,
    batch: String,
    amount: { type: Number, required: true },
    dueDate: { type: String, required: true }, // 'YYYY-MM-DD'
    status: {
      type: String,
      enum: ["pending", "overdue", "paid"],
      default: "pending",
    },
    phone: String,
    lastReminder: { type: String, default: "Never" },
    paymentDate: String,
    method: String, // Cash / GPay / Transfer
    receiptNo: String,
  },
  { timestamps: true }
);

export default mongoose.model("Fee", feeSchema);
