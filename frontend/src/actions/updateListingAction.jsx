import { redirect } from "react-router-dom";
import {fetchWithAuth} from "../auth/fetchWithAuth.jsx";
const API_URL = import.meta.env.VITE_API_URL;

export async function updateListingAction({ request, params }) {
  const listingId = params.id;
  const formData = await request.formData();

  console.log("Listing Data:", Object.fromEntries(formData), "listingId", listingId);
try{
  const response = await fetchWithAuth(`${API_URL}/listings/${listingId}`, {
                    method: "PUT",
                    //body: JSON.stringify(listing) we dont do this beacuse file cant be a jsom object 
                    body: formData
                    });

  console.log(response);

  if(response.status === 400){
    const errorData = await response.json();
    console.log("Validation Errors:", errorData.errors);
    return errorData;
  }
  
  if (!response.ok) {
    throw new Response("Failed to create listing", {
      status: response.status,
    });
  }

  const data = await response.json();

  return redirect(`/listings/${data.ListingId}`);
}
catch(error){
  if (error instanceof Response) {
    throw error;
  }
  // Server unreachable / network error
  throw new Error("Server is currently unavailable. Please try again later.");
}
}
