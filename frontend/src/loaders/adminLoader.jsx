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
       
        return await response.json();
    } catch (error) {
        if (error instanceof Response) {
            throw error;
        }

        throw new Error(
            "Unable to load admin dashboard."
        );
    }
}