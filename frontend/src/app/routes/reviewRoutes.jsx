import { deleteReviewAction } from "../../actions/deleteReviewAction.jsx";
import ProtectedRoute from "../../auth/ProtectedRoute.jsx";
import { createReviewAction } from "../../actions/createReviewAction.jsx";
export const reviewRoutes = [
  {
    path: "/listings/:id/reviews/:reviewId/delete",
    action: deleteReviewAction,
  },
  {
    path: "listings/:id/reviews/new",
    action: createReviewAction,
  }
];