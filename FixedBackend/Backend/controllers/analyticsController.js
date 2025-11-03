import Fee from "../models/Fee.js";
import Expense from "../models/Expense.js";
import Student from "../models/Student.js";
import Instructor from "../models/Instructor.js";

/**
 * ======================================
 * 📊 ANALYTICS CONTROLLER (Dashboard Data)
 * ======================================
 */

// ✅ 1️⃣ Admin Dashboard Stats Summary
export const getAdminDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalInstructors = await Instructor.countDocuments();

    const totalRevenue = await Fee.aggregate([
      { $match: { status: "paid" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const totalExpenses = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    const profit =
      (totalRevenue[0]?.total || 0) - (totalExpenses[0]?.total || 0);

    res.status(200).json({
      totalStudents,
      totalInstructors,
      totalRevenue: totalRevenue[0]?.total || 0,
      totalExpenses: totalExpenses[0]?.total || 0,
      profit,
    });
  } catch (error) {
    console.error("❌ Error fetching dashboard stats:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ 2️⃣ Revenue Overview (Monthly / Weekly)
export const revenueOverview = async (req, res) => {
  try {
    const { range = "monthly" } = req.query; // monthly | weekly
    const paid = await Fee.find({ status: "paid" });
    const expenses = await Expense.find({});

    const monthLabel = (isoDate) => {
      const d = new Date(isoDate);
      return d.toLocaleString("en-US", { month: "short", year: "numeric" });
    };

    if (range === "weekly") {
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth();
      const weekOf = (date) =>
        Math.min(4, Math.floor((new Date(date).getDate() - 1) / 7) + 1);

      const buckets = [1, 2, 3, 4].map((w) => ({
        week: `Week ${w}`,
        revenue: 0,
        expenses: 0,
        profit: 0,
      }));

      paid.forEach((p) => {
        if (!p.paymentDate) return;
        const dt = new Date(p.paymentDate);
        if (dt.getMonth() === month && dt.getFullYear() === year) {
          const w = weekOf(dt);
          buckets[w - 1].revenue += p.amount || 0;
        }
      });

      expenses.forEach((ex) => {
        const dt = new Date(ex.date);
        if (dt.getMonth() === month && dt.getFullYear() === year) {
          const w = weekOf(dt);
          buckets[w - 1].expenses += ex.amount || 0;
        }
      });

      buckets.forEach((b) => (b.profit = b.revenue - b.expenses));
      return res.json({ range: "weekly", data: buckets });
    }

    // Monthly aggregation
    const mapMonthly = new Map();
    paid.forEach((p) => {
      const label = monthLabel(p.paymentDate || p.dueDate || new Date());
      const slot =
        mapMonthly.get(label) || { month: label, revenue: 0, expenses: 0 };
      slot.revenue += p.amount || 0;
      mapMonthly.set(label, slot);
    });

    expenses.forEach((ex) => {
      const label = monthLabel(ex.date);
      const slot =
        mapMonthly.get(label) || { month: label, revenue: 0, expenses: 0 };
      slot.expenses += ex.amount || 0;
      mapMonthly.set(label, slot);
    });

    const data = Array.from(mapMonthly.values())
      .sort((a, b) => new Date(a.month) - new Date(b.month))
      .slice(-4)
      .map((x) => ({ ...x, profit: x.revenue - x.expenses }));

    res.json({ range: "monthly", data });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// ✅ 3️⃣ Expense Breakdown (Pie Chart)
export const expenseBreakdown = async (req, res) => {
  try {
    const breakdown = await Expense.aggregate([
      { $group: { _id: "$category", total: { $sum: "$amount" } } },
      { $project: { _id: 0, category: "$_id", total: 1 } },
    ]);
    res.status(200).json({ data: breakdown });
  } catch (error) {
    console.error("❌ Error fetching expense breakdown:", error.message);
    res.status(500).json({ message: "Server Error" });
  }
};
