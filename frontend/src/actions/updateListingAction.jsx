import { redirect } from "react-router-dom";
import {fetchWithAuth} from "../auth/fetchWithAuth.jsx";
const API_URL = import.meta.env.VITE_API_URL;

export async function updateListingAction({ request, params }) {
  const listingId = params.id;
  const formData = await request.formData();
  const listing = {
    title: formData.get("title"),
    description: formData.get("description"),
    image: formData.get("image"),
    price: Number(formData.get("price")),
    location: formData.get("location"),
    country: formData.get("country"),
    category: formData.get("category"),
    features: formData.getAll("features"),
   
  };

  console.log("Listing Data:", listing , "listingId", listingId);
try{
  const response = await fetchWithAuth(`${API_URL}/listings/${listingId}`, {
                    method: "PUT",
                    body: JSON.stringify(listing),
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