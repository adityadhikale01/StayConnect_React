const API_URL = import.meta.env.VITE_API_URL;
import { filterLogic } from "../utils/filterLogic.jsx";

export async function AllListingsLoader({ request }) {

    const url = new URL(request.url);
    const params = {
        search: url.searchParams.get("search") || "",
        location: url.searchParams.get("location") || "",
        category: url.searchParams.get("category") || "",
        country: url.searchParams.get("country") || "",
        guests: Number(url.searchParams.get("guests")) || 0,
        price: Number(url.searchParams.get("price")) || 0,
        sort: url.searchParams.get("sort") || ""
    };

try {
    console.log("fetchings listings");

    const response= await fetch(`${API_URL}/listings`, {
    method: "GET",
    headers: {
        "Content-Type": "application/json",
    },
    
    } );
    if (!response.ok) {
        throw new Error("Failed to fetch listings");
    }
    const result = await response.json();
    const listings = result.listings;
    const filteredListings = filterLogic(params, listings);
    console.log(filteredListings);
    return { 

        listings: filteredListings,
        filters: params
    };

} catch (error) {
    console.log("error block", error);
    if (error instanceof Response) {
    throw error;
    }
    throw new Error("Server is currently unavailable. Please try again later.");
  
    }
}