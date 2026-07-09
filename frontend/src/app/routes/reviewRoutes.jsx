import { deleteReviewAction } from "../../actions/deleteReviewAction.jsx";
import ProtectedRoute from "../../auth/ProtectedRoute.jsx";
export const reviewRoutes = [
  {
    path: "reviews/:reviewId/delete",
    action: deleteReviewAction,
  },
];