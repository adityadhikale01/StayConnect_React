import { useState } from "react";
import {
  useRouteLoaderData,
  useNavigate,
  Link,
  useSubmit,
} from "react-router-dom";

import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";

import ListingHeader from "../../components/Listing/ListingHeader/ListingHeader.jsx";
import ListingImageBar from "../../components/Listing/ListingsImageBar/ListingImageBar.jsx";
import HostCard from "../../components/cards/HostCard/HostCard.jsx";
import BookingCard from "../../components/cards/BookingCard/BookingCard.jsx";
import ReviewCard from "../../components/Review/ReviewCard.jsx";
import ReviewBox from "../../components/Review/ReviewForm.jsx";
import ErrorBlock from "../../components/errorBlock/ErrorBlock.jsx";
import AminitiesSection from "../../components/Listing/aminities/AminitiesSection.jsx";
import ListingMap from "../../components/map/Map.jsx";

import { useAuth } from "../../auth/useAuth.jsx";
import { fetchWithAuth } from "../../auth/fetchWithAuth.jsx";
import { invalidateListingsCache } from "../../utils/listingsCache.js";
import "./ListingDetails.css";

export default function ListingsDetail() {
  const listing = useRouteLoaderData("listing-details");
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const submit = useSubmit();
  const [deleteError, setDeleteError] = useState("");

  const {
    title,
    description,
    image,
    price,
    location,
    country,
    features,
    maxGuests,
    bookedDates = [],
  } = listing;

  const reviews = listing.reviews || [];
  const ownerId = listing.owner?._id || listing.owner;
  const owner = listing.owner || {};
  const isListingOwner = Boolean(
    currentUser && ownerId && currentUser._id === ownerId
  );

  const avgRating =
    reviews.length > 0
      ? Number(
          (
            reviews.reduce((acc, review) => acc + review.rating, 0) /
            reviews.length
          ).toFixed(1)
        )
      : 0;
  const reviewCount = reviews.length;

  const yearsHosting = owner.createdAt
    ? Math.max(
        1,
        new Date().getFullYear() - new Date(owner.createdAt).getFullYear()
      )
    : 1;

  function handleDelete(reviewId) {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    submit(
      {},
      {
        method: "delete",
        action: `/listings/${listing._id}/reviews/${reviewId}/delete`,
      }
    );
  }

  async function handleListingDelete() {
    setDeleteError("");
    if (!window.confirm("Are you sure you want to delete this listing?")) {
      return;
    }

    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await fetchWithAuth(
        `${API_URL}/listings/${listing._id}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        invalidateListingsCache();
        navigate("/profile");
        return;
      }

      const data = await response.json().catch(() => ({}));
      setDeleteError(data.message || "Failed to delete listing.");
    } catch {
      setDeleteError("Unable to delete listing right now. Please try again.");
    }
  }

  const heroImageUrl =
    image?.[0]?.url ||
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6";

  return (
    <div className="listing-details-page">
      <ErrorBlock errors={listing?.errors} messageToShow={deleteError} />

      <div className="listing-details-page-hero">
        <ListingHeader
          listingId={listing._id}
          title={title}
          rating={avgRating}
          reviews={reviewCount}
          location={location}
          country={country}
        />
        <ListingImageBar image={heroImageUrl} title={title} />
      </div>

      {isListingOwner && (
        <div className="listing-detail-actions">
          <Link
            to={`/listings/${listing._id}/edit`}
            className="edit-listing-btn"
          >
            <EditRoundedIcon fontSize="small" />
            Edit Listing
          </Link>

          <button
            type="button"
            className="delete-listing-btn"
            onClick={handleListingDelete}
          >
            <DeleteOutlineRoundedIcon fontSize="small" />
            Delete Listing
          </button>
        </div>
      )}

      <div className="listings-details-content">
        <div className="listings-details-left">
          <HostCard
            hostName={owner.name || "StayConnect Host"}
            hostImage={owner.avatar || null}
            hostEmail={owner.email || ""}
            yearsHosting={yearsHosting}
            rating={avgRating}
            reviews={reviewCount}
            description="Welcome! My goal is to make every guest feel right at home by providing a spotless, comfortable, and memorable stay. Feel free to reach out before booking."
          />

          <div className="listing-description">
            <h2>About this space</h2>
            <p>{description}</p>
          </div>

          <AminitiesSection features={features} />
        </div>

        <div className="listings-details-right">
          <BookingCard
            price={price}
            listingId={listing._id}
            maxGuests={maxGuests || 2}
            bookedDates={bookedDates}
          />
        </div>
      </div>

      <section id="reviews" className="listing-reviews-block">
        <ReviewBox id={listing._id} />
        <h2 className="reviews-heading">Guest Reviews ({reviews.length})</h2>
        <div className="reviews-grid">
          {reviews.length === 0 ? (
            <p className="no-reviews-msg">
              No reviews yet. Be the first guest to share your experience!
            </p>
          ) : (
            reviews.map((review) => (
              <ReviewCard
                review={review}
                key={review._id}
                onDelete={() => handleDelete(review._id)}
              />
            ))
          )}
        </div>
      </section>

      <section className="listing-map-block">
        <h3>Where you'll be</h3>
        <ListingMap listing={listing} />
      </section>
    </div>
  );
}
