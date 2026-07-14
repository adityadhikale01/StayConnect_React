import { fetchWithAuth } from "../auth/fetchWithAuth";

const API_URL = import.meta.env.VITE_API_URL;

export async function adminLoader() {
    try {
        const response = await fetchWithAuth(
                                `${API_URL}/admin`,{
                                    method: "GET",
                                }
                            );
                            
        console.log("response", response);
        const data = await response.json();

        if (!response.ok) {
            throw new Response(data.message || "Unable to load admin dashboard.", {
                status: response.status,
                statusText: response.statusText,
            });
        }
       
        return data;
    } catch (error) {
        if (error instanceof Response) {
            throw error;
        }

        throw new Error(
            "Unable to load admin dashboard."
        );
    }
}
