import mongoose from "mongoose";
import Review from "../reviews/reviewModel.js";
import Listing from "../listings/listingModel.js";

async function createReview(req, res) {
  const { id } = req.params;
  const rating = Number(req.body?.rating);
  const comment = typeof req.body?.comment === "string" ? req.body.comment.trim() : "";

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid listing ID.",
    });
  }

  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({
      success: false,
      message: "Rating must be a number between 1 and 5.",
    });
  }

  if (!comment || comment.length > 1000) {
    return res.status(400).json({
      success: false,
      message: "Review comment is required and cannot exceed 1000 characters.",
    });
  }

  const listingExists = await Listing.findById(id).select("_id").lean();
  if (!listingExists) {
    return res.status(404).json({
      success: false,
      message: "Listing not found.",
    });
  }

  const review = await Review.create({
    rating,
    comment,
    listing: id,
    user: req.user.id,
  });

  const updatedListing = await Listing.findByIdAndUpdate(
    id,
    { $push: { reviews: review._id } },
    { new: true }
  );

  if (!updatedListing) {
    await Review.findByIdAndDelete(review._id);
    return res.status(404).json({
      success: false,
      message: "Listing not found.",
    });
  }

  return res.status(201).json({
    success: true,
    message: "Review created successfully",
    updatedListing,
  });
}

async function deleteReview(req, res) {
  const { id, reviewId } = req.params;

  if (
    !mongoose.Types.ObjectId.isValid(id) ||
    !mongoose.Types.ObjectId.isValid(reviewId)
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid listing or review ID.",
    });
  }

  await Promise.all([
    Listing.findByIdAndUpdate(id, {
      $pull: {
        reviews: reviewId,
      },
    }),
    Review.findByIdAndDelete(reviewId),
  ]);

  return res.status(200).json({
    success: true,
    message: "Review deleted successfully",
  });
}

export { createReview, deleteReview };
