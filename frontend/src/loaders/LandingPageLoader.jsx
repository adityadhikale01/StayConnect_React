const API_URL = import.meta.env.VITE_API_URL;

export async function LandingPageLoader() {
  try {
    const response = await fetch(`${API_URL}/home`, {
      method: "GET",
    });

    const data = await response.json();
    const featuredDestinations = data.listing;
    return {
      featuredDestinations,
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
