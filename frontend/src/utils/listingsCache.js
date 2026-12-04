const API_URL = import.meta.env.VITE_API_URL;
const CACHE_TTL_MS = 60 * 1000;

let cachedListings = null;
let cacheTimestamp = 0;
let inFlightPromise = null;

export function invalidateListingsCache() {
  cachedListings = null;
  cacheTimestamp = 0;
  inFlightPromise = null;
}

export function getListingsCacheState() {
  const hasCache = Array.isArray(cachedListings);
  const isFresh = hasCache && Date.now() - cacheTimestamp < CACHE_TTL_MS;
  return { cachedListings, hasCache, isFresh };
}

export async function fetchListingsFromServer() {
  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = (async () => {
    try {
      const response = await fetch(`${API_URL}/listings`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Response("Failed to fetch listings", {
          status: response.status,
        });
      }

      const result = await response.json();
      const listings = result.listings || [];
      cachedListings = listings;
      cacheTimestamp = Date.now();
      return listings;
    } catch (error) {
      if (error instanceof Response) {
        throw error;
      }
      throw new Error("Server is currently unavailable. Please try again later.", {
        cause: error,
      });
    } finally {
      inFlightPromise = null;
    }
  })();

  return inFlightPromise;
}

export function prefetchListings() {
  const { cachedListings: cached, isFresh } = getListingsCacheState();
  if (isFresh) return Promise.resolve(cached);
  return fetchListingsFromServer().catch(() => null);
}
