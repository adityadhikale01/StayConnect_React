import express from "express";
import { createReview, deleteReview } from "./reviewController.js";
import authMiddleware from "../../middleware/authMiddleware.js";
import { WrapAsync } from "../../utils/WrapAsync.js";
import { isReviewOwner } from "./isReviewOwner.js";

const router = express.Router({ mergeParams: true });

router.post("/reviews", authMiddleware, WrapAsync(createReview));
router.delete(
  "/reviews/:reviewId",
  authMiddleware,
  WrapAsync(isReviewOwner),
  WrapAsync(deleteReview)
);

export default router;
