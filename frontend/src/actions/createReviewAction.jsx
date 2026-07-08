import { redirect } from "react-router-dom";

const apiUrl = import.meta.env.VITE_API_URL;

export async function reviewAction({ request, params }) {
    const formData = await request.formData();
    const listingId = params.id;
    const user = localStorage.getItem("user");
    const accessToken = localStorage.getItem("accessToken");
    const review = {
    rating: Number(formData.get("rating")),
    comment: formData.get("comment"),
    listing: listingId,
    user: user._id,
  };
  console.log("Submitting review:", review,"accessToken", accessToken);
  const response = await fetch(`${apiUrl}/listings/${params.id}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
       Authorization: `Bearer ${accessToken}`, // if using JWT in localStorage
    }, // if using cookies/JWT cookies
    body: JSON.stringify(review),
    credentials: "include", // if using cookies/JWT cookies
  });

  if (!response.ok) {
    throw new Response("Failed to submit review.", {
      status: response.status,
    });
  }

  return redirect(`/listings/${params.id}`);
}