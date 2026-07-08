import Joi from "joi";

export const listingSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(3)
        .max(100)
        .required(),

    description: Joi.string()
        .min(10)
        .max(2000)
        .required(),

    image: Joi.string()
        .uri()
        .required(),

    price: Joi.number()
        .min(0)
        .required(),

    location: Joi.string()
        .trim()
        .required(),

    country: Joi.string()
        .trim()
        .required(),

    category: Joi.string()
        .trim()
        .required(),

    maxGuests: Joi.number()
        .integer()
        .min(1)
        .default(2),

    rating: Joi.number()
        .min(0)
        .max(5)
        .default(0),

    reviewCount: Joi.number()
        .integer()
        .min(0)
        .default(0),

    features: Joi.array()
        .items(Joi.string().trim())
        .default([]),

    reviews: Joi.array()
        .items(
            Joi.string().hex().length(24)
        )
        .default([]),

    owner: Joi.string()
        .hex()
        .length(24)
        .required(),
});