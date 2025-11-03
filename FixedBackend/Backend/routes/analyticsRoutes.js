import express from "express";
import {
  getAdminDashboardStats,
  revenueOverview,
  expenseBreakdown,
} from "../controllers/analyticsController.js";

const router = express.Router();

// ✅ Admin Dashboard Summary
router.get("/dashboard", getAdminDashboardStats);

// ✅ Revenue Overview (monthly / weekly)
router.get("/revenue-overview", revenueOverview);

// ✅ Expense Breakdown (pie chart)
router.get("/expense-breakdown", expenseBreakdown);

// ✅ Export router (this fixes the “does not provide an export named 'default'” error)
export default router;
