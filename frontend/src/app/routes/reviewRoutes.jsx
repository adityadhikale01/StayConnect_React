import { deleteReviewAction } from "../../actions/deleteReviewAction.jsx";

export const reviewRoutes = [
  {
    path: "reviews/:reviewId/delete",
    action: deleteReviewAction,
  },
];