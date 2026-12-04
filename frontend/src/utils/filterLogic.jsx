import { getWishlistIds } from "./wishlistStorage.jsx";

export const filterLogic = (params, listings) => {
  let filteredListings = [...listings];

  /* ---------------- Saved Wishlist ---------------- */
  if (params.saved) {
    const savedIds = new Set(getWishlistIds());
    filteredListings = filteredListings.filter((listing) =>
      savedIds.has(listing._id)
    );
  }

  /* ---------------- Search ---------------- */
  if (params.search) {
    const value = params.search.toLowerCase();
    filteredListings = filteredListings.filter((listing) => {
      return (
        listing.title?.toLowerCase().includes(value) ||
        listing.location?.toLowerCase().includes(value) ||
        listing.country?.toLowerCase().includes(value) ||
        listing.category?.toLowerCase().includes(value)
      );
    });
  }

  /* ---------------- Landing Location ---------------- */
  if (params.location) {
    const locValue = params.location.toLowerCase();
    filteredListings = filteredListings.filter(
      (listing) =>
        listing.location?.toLowerCase().includes(locValue) ||
        listing.country?.toLowerCase().includes(locValue)
    );
  }

  /* ---------------- Category ---------------- */
  if (params.category) {
    const catValue = params.category.toLowerCase();
    filteredListings = filteredListings.filter((listing) =>
      listing.category?.toLowerCase().includes(catValue)
    );
  }

  /* ---------------- Country ---------------- */
  if (params.country) {
    const countryValue = params.country.toLowerCase();
    filteredListings = filteredListings.filter(
      (listing) => listing.country?.toLowerCase() === countryValue
    );
  }

  /* ---------------- Guests ---------------- */
  if (params.guests > 0) {
    filteredListings = filteredListings.filter(
      (listing) => (listing.maxGuests || 2) >= params.guests
    );
  }

  /* ---------------- Price ---------------- */
  if (params.price > 0) {
    filteredListings = filteredListings.filter(
      (listing) => listing.price >= params.price
    );
  }

  /* ---------------- Sorting ---------------- */
  switch (params.sort) {
    case "priceLow":
      filteredListings.sort((a, b) => a.price - b.price);
      break;

    case "priceHigh":
      filteredListings.sort((a, b) => b.price - a.price);
      break;

    case "rating":
      filteredListings.sort(
        (a, b) =>
          (b.averageRateing || b.rating || 0) -
          (a.averageRateing || a.rating || 0)
      );
      break;

    case "newest":
      filteredListings.sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
      break;

    default:
      break;
  }

  return filteredListings;
};
