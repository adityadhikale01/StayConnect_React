import {
    getAccessToken,
    saveAccessToken,
    clearAuth,
} from "../auth/authStorage";

import { refreshToken } from "./authApi";

export async function fetchWithAuth(url, options = {}) {
    let accessToken = getAccessToken();
    
    const makeRequest = (token) =>
        fetch(url, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
                Authorization: `Bearer ${token}`,
            },
            credentials: "include",
        });

    // First request
    let response = await makeRequest(accessToken);

    // Access token is still valid
    if (response.status !== 401) {
        if (!response.ok) {
            throw response;
        }
        return response;
    }

    console.log("Access token expired. Refreshing...");

    // Try refreshing the token
    const refresh = await refreshToken();

    if (!refresh) {
        clearAuth();

        // Redirect to login
        window.location.href = "/login";

        throw new Response(null, {
            status: 401,
            statusText: "Session expired. Please login again.",
        });
    }

    // Save new access token
    saveAccessToken(refresh.accessToken);

    // Retry original request
    response = await makeRequest(refresh.accessToken);

    if (!response.ok) {
        throw response;
    }

    return response;
}