import Fee from "../models/Fee.js";

/**
 * ======================================
 * 💳 FEE CONTROLLER (Unified & Fixed)
 * ======================================
 */

// ✅ Get all fees
export const getAllFees = async (req, res) => {
  try {
    const { status } = req.query; // optional filter: pending | overdue | paid
    const filter = {};
    if (status) filter.status = status;

    const fees = await Fee.find(filter).sort({ dueDate: 1 });
    res.status(200).json(fees);
  } catch (error) {
    console.error("❌ Error fetching fees:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ Add new fee
export const addFee = async (req, res) => {
  try {
    const newFee = new Fee(req.body);
    await newFee.save();
    res.status(201).json(newFee);
  } catch (error) {
    console.error("❌ Error adding fee:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// ✅ Update fee status (paid / pending)
export const updateFeeStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status = "paid", method = "Cash", paymentDate } = req.body;

    const fee = await Fee.findById(id);
    if (!fee) return res.status(404).json({ message: "Fee not found" });

    fee.status = status;
    fee.paymentDate = paymentDate || new Date().toISOString().split("T")[0];
    fee.method = method;
    if (status === "paid" && !fee.receiptNo) {
      fee.receiptNo = `RCP${Math.floor(100000 + Math.random() * 900000)}`;
    }

    await fee.save();
    res.status(200).json(fee);
  } catch (error) {
    console.error("❌ Error updating fee status:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// ✅ Delete fee
export const deleteFee = async (req, res) => {
  try {
    const { id } = req.params;
    const fee = await Fee.findByIdAndDelete(id);

    if (!fee) return res.status(404).json({ message: "Fee record not found" });
    res.status(200).json({ message: "Fee record deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting fee:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Extra: Pending dues summary
export const pendingDues = async (req, res) => {
  try {
    const dues = await Fee.find({ status: { $in: ["pending", "overdue"] } });
    const totalPending = dues.reduce((sum, f) => sum + (f.amount || 0), 0);
    res.status(200).json({ count: dues.length, totalPending, dues });
  } catch (error) {
    console.error("❌ Error fetching pending dues:", error.message);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Extra: Payment history
export const paymentHistory = async (req, res) => {
  try {
    const paid = await Fee.find({ status: "paid" }).sort({ paymentDate: -1 });
    res.status(200).json(paid);
  } catch (error) {
    console.error("❌ Error fetching payment history:", error.message);
    res.status(500).json({ message: error.message });
  }
};
