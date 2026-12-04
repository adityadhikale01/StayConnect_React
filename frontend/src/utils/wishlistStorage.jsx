const WISHLIST_KEY = "stayconnect_wishlist";

export function getWishlistIds() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isWishlisted(listingId) {
  if (!listingId) return false;
  return getWishlistIds().includes(listingId);
}

export function toggleWishlist(listingId) {
  if (!listingId) return [];
  const current = getWishlistIds();
  const exists = current.includes(listingId);
  const updated = exists
    ? current.filter((id) => id !== listingId)
    : [...current, listingId];

  localStorage.setItem(WISHLIST_KEY, JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent("stayconnect:wishlist", { detail: updated }));
  return updated;
}
