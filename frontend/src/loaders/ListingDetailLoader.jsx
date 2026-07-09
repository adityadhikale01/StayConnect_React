const API_URL = import.meta.env.VITE_API_URL;
const token = localStorage.getItem("token");
import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";
export async function listingDetailsLoader({ params, request }) {
  const { id } = params;
 console.log("token",token);
try{
  console.log("fetchings listings");
  const response = await fetch(`${API_URL}/listings/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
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
  console.log("listing data", data);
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