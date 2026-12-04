import { fetchWithAuth } from "../auth/fetchWithAuth.jsx";

const API_URL = import.meta.env.VITE_API_URL;

export async function cancelBookingAction({ params }) {
  const { bookingId } = params;
  if (!bookingId) {
    throw new Error("Missing booking ID.");
  }

  try {
    const response = await fetchWithAuth(
      `${API_URL}/bookings/${bookingId}/cancel`,
      {
        method: "PATCH",
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        message: data.message || "Failed to cancel booking.",
      };
    }

    return {
      success: true,
      message: data.message || "Booking cancelled.",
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
