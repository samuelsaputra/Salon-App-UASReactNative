import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  createBooking,
  getBookingsByUser,
  getBookingDetail,
  updateBookingStatus,
  deleteBooking,
} from "../controllers/booking.controller.js";
import { validateBooking } from "../middleware/validate.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, validateBooking, createBooking);
router.get("/user/:userId", authMiddleware, getBookingsByUser);
router.get("/:id", authMiddleware, getBookingDetail);
router.put("/:id/status", authMiddleware, updateBookingStatus);
router.delete("/:id", authMiddleware, deleteBooking);

export default router;
