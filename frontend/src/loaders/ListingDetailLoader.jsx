const API_URL = import.meta.env.VITE_API_URL;
import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";
export async function listingDetailsLoader({ params, request }) {
  const { id } = params;
try{
  
  const response = await fetchWithAuth(`${API_URL}/listings/${id}`, {
    method: "GET"
  });
  
  if(response.status === 404 ){ 
    throw new Response("Listing not found", {
      status: 404,
    });
  }

  if (!response.ok) {
    throw new Response("Listing not found", {
      status: response.status,
    });
  }
  const data = await response.json();
 
  const listing = data.listing;
  return listing;
}catch(error){
    if (error instanceof Response) {
    throw error;
  }
    // Server unreachable / network error
    throw new Error("Server is currently unavailable. Please try again later.");
  }
}
