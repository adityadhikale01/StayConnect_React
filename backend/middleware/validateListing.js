import { listingSchema } from "../features/listings/listingSchema.js";

const validateListing = (req, res, next) => {
    console.log("Inside validate Listing");
    const listingData = req.body;

    listingData.owner = req.user.id;
    console.log("Listing Data:", listingData);
    const { error } = listingSchema.validate(listingData, {
        abortEarly: false,
        stripUnknown: true,
    });

    if (error) {
        console.log("Validation error:", error.details);
        return res.status(400).json({
            success: false,
            errors: error.details.map((err) => err.details),
        });
    }

    next();
};

export default validateListing;