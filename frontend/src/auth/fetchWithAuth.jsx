import {
    getAccessToken,
    saveAccessToken,
    clearAuth,
} from "../auth/authStorage";

import { refreshToken } from "./authApi.jsx";

export async function fetchWithAuth(
    url,
    options = {}
) {

    let accessToken = getAccessToken();
    console.log("Access Token:", accessToken);
    const headers = {
        ...options.headers,
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
    };
//This request trigger if the old accesstoken is valid 

    let response = await fetch(url, {
        ...options,
        headers,
        credentials: "include",
    });
    console.log("First response:", response.status);
    if (response.status !== 401) {
        return response;
    }
// If above request fail then this request trigger
//i.e. if the old access token is expired then this request will trigger to get new access token using refresh token
    console.log("Access token expired");
    const refresh = await refreshToken();
    console.log("Refresh result:", refresh);
    if (!refresh) {

        clearAuth();

        window.location.href = "/login";

        return;
    }
    console.log("Refresh:", refresh);
    saveAccessToken(refresh.accessToken);

    accessToken = refresh.accessToken;
//we have completed the refreshtoken flow
    response = await fetch(url, {

        ...options,

        headers: {

            ...options.headers,

            Authorization: `Bearer ${accessToken}`,
        },

        credentials: "include",
    });

    return response;
}