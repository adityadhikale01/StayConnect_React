import { listingSchema } from "./listingSchema.js";
import { deleteCloudinaryImage } from "../../config/cloudinary.config.js";

export async function validateListing(req, res, next) {
  if (typeof req.body.features === "string") {
    req.body.features = [req.body.features];
  }

  if (!req.file && req.method === "POST") {
    return res.status(400).json({
      success: false,
      message: "Image is required.",
    });
  }

  const { error, value } = listingSchema.validate(req.body, {
    abortEarly: false, // Return all validation errors
    stripUnknown: true, // Remove fields not defined in the schema
  });

  if (error) {
    if (req.file?.filename) {
      await deleteCloudinaryImage(req.file.filename);
    }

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

  value.owner = req.user.id;
  req.body = value;
  next();
}
