import { filterLogic } from "../utils/filterLogic.jsx";
import {
  fetchListingsFromServer,
  getListingsCacheState,
} from "../utils/listingsCache.js";

export async function AllListingsLoader({ request }) {
  const url = new URL(request.url);
  const params = {
    search: url.searchParams.get("search") || "",
    location: url.searchParams.get("location") || "",
    category: url.searchParams.get("category") || "",
    country: url.searchParams.get("country") || "",
    guests: Number(url.searchParams.get("guests")) || 0,
    price: Number(url.searchParams.get("price")) || 0,
    sort: url.searchParams.get("sort") || "",
    checkIn: url.searchParams.get("checkIn") || "",
    checkOut: url.searchParams.get("checkOut") || "",
    saved: url.searchParams.get("saved") === "true",
  };

  const { cachedListings, hasCache, isFresh } = getListingsCacheState();

  if (hasCache) {
    if (!isFresh) {
      fetchListingsFromServer().catch(() => null);
    }

    return {
      listingsData: filterLogic(params, cachedListings),
      filters: params,
    };
  }

  const listingsData = fetchListingsFromServer().then((listings) =>
    filterLogic(params, listings)
  );

  return {
    listingsData,
    filters: params,
  };
}
