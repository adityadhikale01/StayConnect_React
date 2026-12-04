import { redirect } from "react-router-dom";
import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";
import { invalidateListingsCache } from "../utils/listingsCache.js";

const API_URL = import.meta.env.VITE_API_URL;

export async function createListingAction({ request }) {
  const formData = await request.formData();

  try {
    const response = await fetchWithAuth(`${API_URL}/listings`, {
      method: "POST",
      body: formData,
    });

    if (response.status === 400) {
      const errorData = await response.json();
      return errorData;
    }

    if (!response.ok) {
      throw new Response("Failed to create listing", {
        status: response.status,
      });
    }

    const data = await response.json();
    invalidateListingsCache();
    const listingId = data.listing._id;
    return redirect(`/listings/${listingId}`);
  } catch (error) {
    if (error instanceof Response) {
      throw error;
    }
    throw new Error("Server is currently unavailable. Please try again later.", {
      cause: error,
    });
  }
}
