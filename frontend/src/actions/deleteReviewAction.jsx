const apiUrl = import.meta.env.VITE_API_URL;
export async function deleteReviewAction({ params }) {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${apiUrl}/reviews/${params.reviewId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to delete review");
  }

  return redirect(`/listings/${params.id}`);
}