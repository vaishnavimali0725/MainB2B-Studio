import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    category: String, // Studio Rent / Salaries / Utilities / Equipment / Marketing
    description: String,
    amount: { type: Number, required: true },
    date: { type: String, required: true }, // 'YYYY-MM-DD'
    paymentMethod: String, // Cash/GPay/Bank Transfer
    status: { type: String, enum: ["paid", "pending"], default: "paid" }
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);
