import mongoose from "mongoose";
import Listing from "./listingModel.js";

export async function isListingOwner(req, res, next) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid listing ID.",
    });
  }

  const listing = await Listing.findById(id);

  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found",
    });
  }

  if (listing.owner.toString() !== req.user.id) {
    return res.status(403).json({
      success: false,
      message: "You are not authorized to modify this listing.",
    });
  }

  req.listing = listing;
  next();
}
