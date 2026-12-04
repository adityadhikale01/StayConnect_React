import { redirect } from "react-router-dom";
import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";
import { invalidateListingsCache } from "../utils/listingsCache.js";

const API_URL = import.meta.env.VITE_API_URL;

export async function createReviewAction({ request, params }) {
  const formData = await request.formData();
  const listingId = params.id;

  const review = {
    rating: Number(formData.get("rating")),
    comment: formData.get("comment"),
    listing: listingId,
  };

  try {
    const response = await fetchWithAuth(
      `${API_URL}/listings/${listingId}/reviews`,
      {
        method: "POST",
        body: JSON.stringify(review),
      }
    );

    if (response.status === 400) {
      return await response.json();
    }

    if (!response.ok) {
      throw new Response("Failed to submit review.", {
        status: response.status,
      });
    }

    invalidateListingsCache();
    return redirect(`/listings/${listingId}`);
  } catch (error) {
    if (error instanceof Response) {
      throw error;
    }
    throw new Error("Failed to submit review.", { cause: error });
  }
}
