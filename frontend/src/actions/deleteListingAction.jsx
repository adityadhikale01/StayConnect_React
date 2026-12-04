import { redirect } from "react-router-dom";
import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";
import { invalidateListingsCache } from "../utils/listingsCache.js";

const API_URL = import.meta.env.VITE_API_URL;

export async function deleteListingAction({ params }) {
  if (!params.id) {
    throw new Error("Missing listing ID.");
  }

  try {
    const response = await fetchWithAuth(`${API_URL}/listings/${params.id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Response(errorData.message || "Failed to delete listing", {
        status: response.status,
      });
    }

    invalidateListingsCache();
    return redirect("/profile");
  } catch (error) {
    if (error instanceof Response) {
      throw error;
    }
    throw new Error("Server is currently unavailable. Please try again later.", {
      cause: error,
    });
  }
}
