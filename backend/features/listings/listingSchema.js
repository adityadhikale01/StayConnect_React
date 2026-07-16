import Joi from "joi";

export const listingSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(3)
        .max(100)
        .required()
        .messages({
            "string.empty": "Title is required.",
            "string.min": "Title must be at least 3 characters long.",
            "string.max": "Title cannot exceed 100 characters.",
            "any.required": "Title is required."
        }),

    description: Joi.string()
        .min(10)
        .max(2000)
        .required()
        .messages({
            "string.empty": "Description is required.",
            "string.min": "Description must be at least 10 characters long.",
            "string.max": "Description cannot exceed 2000 characters.",
            "any.required": "Description is required."
        }),

    image: Joi.string()
        .uri()
        .required()
        .messages({
            "string.empty": "Image URL is required.",
            "string.uri": "Please provide a valid image URL.",
            "any.required": "Image URL is required."
        }),

    price: Joi.number()
        .min(0)
        .required()
        .messages({
            "number.base": "Price must be a number.",
            "number.min": "Price cannot be negative.",
            "any.required": "Price is required."
        }),

    location: Joi.string()
        .trim()
        .required()
        .messages({
            "string.empty": "Location is required.",
            "any.required": "Location is required."
        }),

    country: Joi.string()
        .trim()
        .required()
        .messages({
            "string.empty": "Country is required.",
            "any.required": "Country is required."
        }),

    category: Joi.string()
        .trim()
        .required()
        .messages({
            "string.empty": "Category is required.",
            "any.required": "Category is required."
        }),

    maxGuests: Joi.number()
        .integer()
        .min(1)
        .default(2)
        .messages({
            "number.base": "Maximum guests must be a number.",
            "number.integer": "Maximum guests must be a whole number.",
            "number.min": "At least 1 guest is required."
        }),

    rating: Joi.number()
        .min(0)
        .max(5)
        .default(0)
        .messages({
            "number.base": "Rating must be a number.",
            "number.min": "Rating cannot be less than 0.",
            "number.max": "Rating cannot exceed 5."
        }),

    reviewCount: Joi.number()
        .integer()
        .min(0)
        .default(0)
        .messages({
            "number.base": "Review count must be a number.",
            "number.integer": "Review count must be a whole number.",
            "number.min": "Review count cannot be negative."
        }),

    features: Joi.array()
        .items(Joi.string().trim())
        .default([])
        .messages({
            "array.base": "Features must be an array."
        }),

    reviews: Joi.array()
        .items(
            Joi.string().hex().length(24).messages({
                "string.hex": "Invalid review ID.",
                "string.length": "Review ID must be 24 characters long."
            })
        )
        .default([]),

    owner: Joi.string()
});


