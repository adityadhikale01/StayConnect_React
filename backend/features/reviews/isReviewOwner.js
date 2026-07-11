import Review from "./reviewModel.js";

export async function isReviewOwner(req, res, next) {
  const { reviewId } = req.params;
  console.log("reviewId", reviewId);
  const review = await Review.findById(reviewId);

  if (!review) {
    return res.status(404).json({
      success: false,
      message: "Review not found",
    });
  }
  console.log("review.user.toString()", review.user.toString());
  console.log("req.user.id", req.user.id);
  console.log(review);
  if (review.user.toString() !== req.user.id) {
    return res.status(403).json({
      success: false,
      message: "Not authorized",
    });
  }

  req.review = review;
  next();
}