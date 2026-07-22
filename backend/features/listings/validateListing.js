import { listingSchema } from "./listingSchema.js";

export function validateListing(req, res, next) {
    console.log("Inside validate listing");
    console.log("req.body", req.body);
    console.log("req.file   ", req.file);
    const { error, value } = listingSchema.validate(req.body, {
        abortEarly: false,   // Return all validation errors
        stripUnknown: true,  // Remove fields not defined in the schema
    });
    console.log("req.body", req.body);
    console.log("req.file ", req.file);
    console.log(req.method);
    console.log("req.file", req.file);
    if(!req.file && req.method === "POST"){ 
        return res.status(400).json({
            success: false,
            message: "Image is required.",
        });
    }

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
    console.log("req.body", req.body,"exiting");
    next();
}
