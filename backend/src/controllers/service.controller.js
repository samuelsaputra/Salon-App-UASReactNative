import db from "../config/db.js";

// GET ALL SERVICES
export const getAllServices = async (req, res, next) => {
  try {
    const [services] = await db.query(
      "SELECT id, name, description, image_url, duration_minutes, price, rating FROM services",
    );

    res.status(200).json({
      success: true,
      data: services,
    });
  } catch (error) {
    next(error);
  }
};

// GET SERVICE DETAIL
export const getServiceById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query("SELECT * FROM services WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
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
