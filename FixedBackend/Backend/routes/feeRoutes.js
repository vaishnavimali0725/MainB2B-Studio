import express from "express";
import {
  getAllFees,
  addFee,
  updateFeeStatus,
  deleteFee,
} from "../controllers/feeController.js";

const router = express.Router();

// Get all fees
router.get("/", getAllFees);

// Add new fee record
router.post("/", addFee);

// Update payment status (paid/pending)
router.put("/:id", updateFeeStatus);

// Delete fee
router.delete("/:id", deleteFee);

export default router;
