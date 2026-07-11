import { redirect } from "react-router-dom";
import { useAuth } from "../auth/useAuth.jsx";
import {fetchWithAuth} from "../auth/fetchWithAuth.jsx";
const API_URL = import.meta.env.VITE_API_URL;

export async function createReviewAction({ request, params }) {
    const formData = await request.formData();
    const listingId = params.id;
    const user = localStorage.getItem("user");
    const accessToken = localStorage.getItem("accessToken");
    const review = {
    rating: Number(formData.get("rating")),
    comment: formData.get("comment"),
    listing: listingId,
  };

  const response = await fetchWithAuth(`${API_URL}/listings/${params.id}/reviews`, {
    method: "POST", 
    body: JSON.stringify(review),
  });

  if (!response.ok) {
    throw new Response("Failed to submit review.", {
      status: response.status,
    });
  }

  return redirect(`/listings/${params.id}`);
}