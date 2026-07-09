import { listingSchema } from "./listingSchema.js";

export function validateListing(req, res, next) {
    const { error, value } = listingSchema.validate(req.body, {
        abortEarly: false,   // Return all validation errors
        stripUnknown: true,  // Remove fields not defined in the schema
    });

    if (error) {
        const errors = error.details.map((detail) => ({
            field: detail.path.join("."),
            message: detail.message,
        }));

        return res.status(400).json({
            success: false,
            message: "Validation failed.",
            errors,
        });
    }

    

    value.owner = req.user.id; // Set the owner field to the authenticated user's ID
    req.body = value;

    next();
}