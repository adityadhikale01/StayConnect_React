const API_URL = import.meta.env.VITE_API_URL;


export async function LandingPageLoader({ params, request }) {
  
try{
  console.log("fetchings listings");
  const response = await fetch(`${API_URL}/home`, {
    method: "GET"
  });
  

  const data = await response.json();
  console.log("Home data", data);
  const featuredDestinations = data.listing;
  return {
    featuredDestinations: featuredDestinations
  }
}catch(error){
    if (error instanceof Response) {
    throw error;
  }
    // Server unreachable / network error
    throw new Error("Server is currently unavailable. Please try again later.");
  }
}