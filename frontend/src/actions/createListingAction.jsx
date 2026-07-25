import { redirect } from "react-router-dom";
import {fetchWithAuth} from "../auth/fetchWithAuth.jsx";
const API_URL = import.meta.env.VITE_API_URL;

export async function createListingAction({ request  }) {
  
  const formData = await request.formData();
  const listing={
    title: formData.get("title"),
    description: formData.get("description"),
    price: formData.get("price"),
    //image: formData.get("image"),
    location: formData.get("location"),
    category: formData.get("category"),
    country: formData.get("country"),
    feature: formData.get("feature"),
  }
  const obj = Object.fromEntries(formData);
try{
  const response = await fetchWithAuth(`${API_URL}/listings`, {
                    method: "POST",
                  //  body: JSON.stringify(listing), we dont do this beacuse file cant be a jsom object 
                    body: formData
                    });


  if(response.status === 400){
    const errorData = await response.json();
    return errorData;
  }
  
  if (!response.ok) {
    throw new Response("Failed to create listing", {
      status: response.status,
    });
  }

  const data = await response.json();
  const listingId = data.listing._id;
  return redirect(`/listings/${listingId}`);
}
catch(error){
  if (error instanceof Response) {
    throw error;
  }
  // Server unreachable / network error
  throw new Error("Server is currently unavailable. Please try again later.");
}
}
