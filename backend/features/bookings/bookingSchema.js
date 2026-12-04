import Joi from "joi";

export const bookingValidationSchema = Joi.object({
  checkIn: Joi.date().iso().required().messages({
    "date.base": "Check-in date must be a valid date.",
    "date.format": "Check-in date must be a valid date.",
    "any.required": "Check-in date is required.",
  }),

  checkOut: Joi.date().iso().greater(Joi.ref("checkIn")).required().messages({
    "date.base": "Check-out date must be a valid date.",
    "date.format": "Check-out date must be a valid date.",
    "date.greater": "Check-out date must be after the check-in date.",
    "any.required": "Check-out date is required.",
  }),

  rooms: Joi.number().integer().min(1).max(20).default(1).messages({
    "number.base": "Rooms must be a number.",
    "number.integer": "Rooms must be a whole number.",
    "number.min": "At least 1 room is required.",
    "number.max": "Cannot reserve more than 20 rooms at once.",
  }),

  guests: Joi.number().integer().min(1).required().messages({
    "number.base": "Guests must be a number.",
    "number.integer": "Guests must be a whole number.",
    "number.min": "At least 1 guest is required.",
    "any.required": "Number of guests is required.",
  }),

  specialRequests: Joi.string().trim().max(500).allow("").default("").messages({
    "string.max": "Special requests cannot exceed 500 characters.",
  }),
});
