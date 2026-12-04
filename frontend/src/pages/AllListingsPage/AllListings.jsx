import { Suspense } from "react";
import {
  Await,
  useLoaderData,
  useNavigation,
  useRevalidator,
  useSearchParams,
  useAsyncError,
} from "react-router-dom";
import { X, Compass, RotateCcw } from "lucide-react";

import ListingCard from "../../components/cards/ListingCard/ListingCard.jsx";
import FilterBar from "../../components/Listing/filter/FilterBar.jsx";
import "./AllListings.css";

function ListingsSkeleton() {
  return (
    <div className="listings-results-shell">
      <div className="listings-meta-skeleton shimmer-box" />
      <section className="listing-grid" aria-busy="true" aria-label="Loading stays">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div className="listing-skeleton-card" key={idx}>
            <div className="skeleton-image shimmer-box" />
            <div className="skeleton-body">
              <div className="skeleton-line skeleton-title shimmer-box" />
              <div className="skeleton-line skeleton-loc shimmer-box" />
              <div className="skeleton-footer">
                <div className="skeleton-line skeleton-price shimmer-box" />
                <div className="skeleton-btn shimmer-box" />
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

function ListingsLoadError() {
  const error = useAsyncError();
  const revalidator = useRevalidator();

  return (
    <div className="listings-empty-state">
      <h3>Unable to load stays</h3>
      <p>{error?.message || "Server is currently unavailable. Please try again."}</p>
      <button
        type="button"
        className="listings-reset-cta"
        onClick={() => revalidator.revalidate()}
      >
        <RotateCcw size={16} />
        Try Again
      </button>
    </div>
  );
}

function ActiveFilterChips({ filters }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const chips = [];
  if (filters.saved) chips.push({ key: "saved", label: "Saved Stays" });
  if (filters.search) chips.push({ key: "search", label: `Search: "${filters.search}"` });
  if (filters.location) chips.push({ key: "location", label: `Location: ${filters.location}` });
  if (filters.category) chips.push({ key: "category", label: `Category: ${filters.category}` });
  if (filters.country) chips.push({ key: "country", label: `Country: ${filters.country}` });
  if (filters.price > 0) chips.push({ key: "price", label: `₹${filters.price.toLocaleString("en-IN")}+` });
  if (filters.guests > 0) chips.push({ key: "guests", label: `${filters.guests}+ Guests` });
  if (filters.sort) chips.push({ key: "sort", label: `Sorted: ${filters.sort}` });

  if (chips.length === 0) return null;

  function removeFilter(key) {
    const next = new URLSearchParams(searchParams);
    next.delete(key);
    setSearchParams(next);
  }

  return (
    <div className="active-filter-chips">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          className="filter-chip"
          onClick={() => removeFilter(chip.key)}
        >
          <span>{chip.label}</span>
          <X size={14} />
        </button>
      ))}
    </div>
  );
}

export default function AllListings() {
  const { listingsData, filters } = useLoaderData();
  const navigation = useNavigation();
  const [, setSearchParams] = useSearchParams();
  const isNavigating = navigation.state === "loading";

  return (
    <div className="all-listings-page">
      <FilterBar filters={filters} />

      <Suspense fallback={<ListingsSkeleton />}>
        <Await resolve={listingsData} errorElement={<ListingsLoadError />}>
          {(listings) => (
            <div className={`listings-results-shell ${isNavigating ? "is-updating" : ""}`}>
              <div className="listings-summary-bar">
                <div className="listings-count">
                  <Compass size={18} />
                  <span>
                    Showing <strong>{listings.length}</strong>{" "}
                    {listings.length === 1 ? "stay" : "stays"}
                  </span>
                </div>
                <ActiveFilterChips filters={filters} />
              </div>

              {listings.length === 0 ? (
                <div className="listings-empty-state">
                  <h3>No stays found</h3>
                  <p>
                    {filters.saved
                      ? "You haven't saved any stays to your wishlist yet. Tap the heart on any stay to save it!"
                      : "No properties match your current filters. Try widening your search criteria."}
                  </p>
                  <button
                    type="button"
                    className="listings-reset-cta"
                    onClick={() => setSearchParams({})}
                  >
                    <RotateCcw size={16} />
                    Show All Stays
                  </button>
                </div>
              ) : (
                <section className="listing-grid">
                  {listings.map((listing) => (
                    <ListingCard key={listing._id} listing={listing} />
                  ))}
                </section>
              )}
            </div>
          )}
        </Await>
      </Suspense>
    </div>
  );
}
