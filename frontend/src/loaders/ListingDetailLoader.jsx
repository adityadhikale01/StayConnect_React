const apiUrl = import.meta.env.VITE_API_URL;

export async function listingDetailsLoader({ params, request }) {
  const { id } = params;

    const token = localStorage.getItem("token");
  
  
  const response = await fetch(`${apiUrl}/listings/${id}`, {
    headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
     }
  });

  if (!response.ok) {
    throw new Response("Listing not found", {
      status: response.status,
    });
  }
    const data = await response.json();

  const listing = data.listing;

  return listing;
}