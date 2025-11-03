import Expense from "../models/Expense.js";

/**
 * ======================================
 * 💰 EXPENSE CONTROLLER (Full CRUD)
 * ======================================
 */

// ✅ Get all expenses (optionally by status)
export const getExpenses = async (req, res) => {
  try {
    const { status } = req.query; // optional: "paid" | "pending"
    const filter = {};
    if (status) filter.status = status;

    const expenses = await Expense.find(filter).sort({ date: -1 });

    const totals = {
      total: expenses.reduce((sum, e) => sum + (e.amount || 0), 0),
      paid: expenses
        .filter((e) => e.status === "paid")
        .reduce((sum, e) => sum + e.amount, 0),
      pending: expenses
        .filter((e) => e.status === "pending")
        .reduce((sum, e) => sum + e.amount, 0),
    };

    res.status(200).json({ items: expenses, totals });
  } catch (error) {
    console.error("❌ Error fetching expenses:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ Add new expense
export const addExpense = async (req, res) => {
  try {
    const expense = new Expense(req.body);
    await expense.save();
    res.status(201).json(expense);
  } catch (error) {
    console.error("❌ Error adding expense:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// ✅ Update existing expense
export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedExpense = await Expense.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    if (!updatedExpense)
      return res.status(404).json({ message: "Expense not found" });

    res.status(200).json(updatedExpense);
  } catch (error) {
    console.error("❌ Error updating expense:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// ✅ Delete expense
export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedExpense = await Expense.findByIdAndDelete(id);

    if (!deletedExpense)
      return res.status(404).json({ message: "Expense not found" });

    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting expense:", error.message);
    res.status(500).json({ message: error.message });
  }
};
