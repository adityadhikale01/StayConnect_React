import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";

const API_URL = import.meta.env.VITE_API_URL;

export async function bookThePropertyAction({ request, params }) {
  const formData = await request.formData();
  const listingId = params.id;

  const bookingPayload = {
    checkIn: formData.get("checkIn"),
    checkOut: formData.get("checkOut"),
    rooms: Number(formData.get("rooms")) || 1,
    guests: Number(formData.get("guests")) || 1,
    specialRequests: formData.get("specialRequests") || "",
  };

  try {
    const response = await fetchWithAuth(
      `${API_URL}/listings/${listingId}/bookings`,
      {
        method: "POST",
        body: JSON.stringify(bookingPayload),
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message: data.message || "Unable to complete your reservation.",
        errors: data.errors || [],
      };
    }

    return {
      success: true,
      message: data.message || "Reservation confirmed!",
      booking: data.booking,
    };
  } catch (error) {
    if (error instanceof Response) {
      throw error;
    }
    return {
      success: false,
      message: "Server is currently unavailable. Please try again later.",
    };
  }
}
