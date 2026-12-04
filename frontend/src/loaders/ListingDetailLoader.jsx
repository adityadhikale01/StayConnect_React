import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";

const API_URL = import.meta.env.VITE_API_URL;

export async function listingDetailsLoader({ params }) {
  const { id } = params;
  try {
    const response = await fetchWithAuth(`${API_URL}/listings/${id}`, {
      method: "GET",
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Response(
        errorData.message ||
          (response.status === 404
            ? "Listing not found"
            : "Unable to load listing"),
        {
          status: response.status,
        }
      );
    }

    const data = await response.json();
    return {
      ...data.listing,
      bookedDates: data.bookedDates || [],
    };
  } catch (error) {
    if (error instanceof Response) {
      throw error;
    }
    throw new Error("Server is currently unavailable. Please try again later.", {
      cause: error,
    });
  }
}
