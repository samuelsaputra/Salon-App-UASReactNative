export const validateBooking = (req, res, next) => {
    const { service_id, booking_date, booking_time } = req.body;

    if (!service_id || !booking_date || !booking_time) {
        return res.status(400).json({
            success: false,
            message: "Please provide service, date, and time for the booking.",
        });
    }

    // Basic date format validation (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(booking_date)) {
        return res.status(400).json({
            success: false,
            message: "Invalid date format. Use YYYY-MM-DD.",
        });
    }

    // Basic time format validation (HH:mm)
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    if (!timeRegex.test(booking_time)) {
        return res.status(400).json({
            success: false,
            message: "Invalid time format. Use HH:mm.",
        });
    }

    next();
};

export const validateAuth = (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required.",
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Invalid email format.",
        });
    }

    next();
};
