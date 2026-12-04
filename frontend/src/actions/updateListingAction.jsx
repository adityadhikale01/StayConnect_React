import { redirect } from "react-router-dom";
import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";
import { invalidateListingsCache } from "../utils/listingsCache.js";

const API_URL = import.meta.env.VITE_API_URL;

export async function updateListingAction({ request, params }) {
  const listingId = params.id;
  const formData = await request.formData();

  try {
    const response = await fetchWithAuth(`${API_URL}/listings/${listingId}`, {
      method: "PUT",
      body: formData,
    });

    if (response.status === 400) {
      const errorData = await response.json();
      return errorData;
    }

    if (!response.ok) {
      throw new Response("Failed to update listing", {
        status: response.status,
      });
    }

    const data = await response.json();
    invalidateListingsCache();

    return redirect(`/listings/${data.ListingId || listingId}`);
  } catch (error) {
    if (error instanceof Response) {
      throw error;
    }
    throw new Error("Server is currently unavailable. Please try again later.", {
      cause: error,
    });
  }
}
