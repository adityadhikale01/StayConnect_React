import ExpressError from "./ExpressError.js";

export async function geocode(location) {
  if (!location?.trim()) return null;

  let response;
  try {
    response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
        location.trim()
      )}`,
      {
        headers: {
          "User-Agent": "Stayconnect/1.0 (andand1510nd@gmail.com)",
        },
        signal: AbortSignal.timeout(8000),
      }
    );
  } catch (err) {
    if (err.name === "TimeoutError" || err.name === "AbortError") {
      throw new ExpressError(
        504,
        "Location lookup timed out. Please try again in a moment."
      );
    }
    throw new ExpressError(
      503,
      "Unable to reach the geocoding service right now. Please try again later."
    );
  }

  if (response.status === 429) {
    throw new ExpressError(
      429,
      "Location lookup rate limit reached. Please wait a few seconds and try again."
    );
  }

  if (!response.ok) {
    throw new ExpressError(
      502,
      "Failed to resolve location coordinates from map service."
    );
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new ExpressError(
      502,
      "Received an invalid response from the location lookup service."
    );
  }

  if (!Array.isArray(data) || data.length === 0) {
    return null;
  }

  const latitude = Number(data[0].lat);
  const longitude = Number(data[0].lon);

  if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
    return null;
  }

  return { latitude, longitude };
}
