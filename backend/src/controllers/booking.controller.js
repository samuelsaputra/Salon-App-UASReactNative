import db from "../config/db.js";

// CREATE BOOKING
export const createBooking = async (req, res, next) => {
  try {
    const { user_id, service_id, booking_date, booking_time, notes } = req.body;

    if (!user_id || !service_id || !booking_date || !booking_time) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const [result] = await db.query(
      `INSERT INTO bookings 
      (user_id, service_id, booking_date, booking_time, notes) 
      VALUES (?, ?, ?, ?, ?)`,
      [user_id, service_id, booking_date, booking_time, notes || null],
    );

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking_id: result.insertId,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL BOOKINGS (BY USER)
export const getBookingsByUser = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const [rows] = await db.query(
      `SELECT b.id, s.name AS service_name, b.booking_date, b.booking_time, b.status
      FROM bookings b
      JOIN services s ON b.service_id = s.id
      WHERE b.user_id = ?
      ORDER BY b.created_at DESC`,
      [userId],
    );

    res.status(200).json({
      success: true,
      data: rows,
    });
  } catch (error) {
    next(error);
  }
};

// GET BOOKING DETAIL
export const getBookingDetail = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      `SELECT b.*, s.name AS service_name, s.price, s.duration_minutes
      FROM bookings b
      JOIN services s ON b.service_id = s.id
      WHERE b.id = ?`,
      [id],
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE BOOKING STATUS
export const updateBookingStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatus = ["pending", "confirmed", "completed", "cancelled"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const [result] = await db.query(
      "UPDATE bookings SET status = ? WHERE id = ?",
      [status, id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking status updated",
    });
  } catch (error) {
    next(error);
  }
};

// DELETE BOOKING
export const deleteBooking = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [result] = await db.query("DELETE FROM bookings WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
