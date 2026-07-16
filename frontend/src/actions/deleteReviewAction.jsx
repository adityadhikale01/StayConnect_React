import { redirect } from "react-router-dom";
import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";
const API_URL = import.meta.env.VITE_API_URL;

export async function deleteReviewAction({ params }) {
  if (!params.id || !params.reviewId) {
    throw new Error("Missing route parameters.");
  }
  console.log("inside delete review action");
  const response = await fetchWithAuth(
    `${API_URL}/listings/${params.id}/reviews/${params.reviewId}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete review");
  }

  return redirect(`/listings/${params.id}`);
}