import { redirect } from "react-router-dom";

const apiUrl = import.meta.env.VITE_API_URL;

export async function createListingAction({ request }) {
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
  console.log("Listing Data:", listing);
  const token = localStorage.getItem("token");
  const response = await fetch(`${apiUrl}/listings`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify(listing),
});
  if (!response.ok) {
    throw new Response("Failed to create listing", {
      status: response.status,
    });
  }

  const data = await response.json();

  return redirect(`/listings/${data._id}`);
}