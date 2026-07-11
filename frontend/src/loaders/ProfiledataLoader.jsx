import { fetchWithAuth } from "../auth/fetchWithAuth";

const API_URL = import.meta.env.VITE_API_URL;

export async function ProfiledataLoader() {
    try {
        const response = await fetchWithAuth(`${API_URL}/users/profile`, {
            method: "GET",
        });

        // If refresh failed, fetchWithAuth already redirected.
        if (!response) return null;

        const data = await response.json();

        if (!response.ok) {
            throw new Response(data.message || "Failed to load profile.", {
                status: response.status,
                statusText: response.statusText,
            });
        }
       
        return {
            user: data.user,
            listings: data.listings,
            hostStats: data.hostStats,
        };
    } catch (error) {
        console.error("Profile Loader Error:", error);

        if (error instanceof Response) {
            throw error;
        }

        throw new Error(
            "Unable to connect to the server. Please try again later."
        );
    }
}