import { bookingValidationSchema } from "./bookingSchema.js";

export function validateBooking(req, res, next) {
  const { error, value } = bookingValidationSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const errors = error.details.map((detail) => ({
      field: detail.path.join("."),
      message: detail.message,
    }));

    return res.status(400).json({
      success: false,
      message: errors[0]?.message || "Booking validation failed.",
      errors,
    });
  }

  req.body = value;
  next();
}
