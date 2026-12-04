import { useState } from "react";
import "./ListingCard.css";
import { MapPin, Heart, Star, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { isWishlisted, toggleWishlist } from "../../../utils/wishlistStorage.jsx";

function optimizeCardImageUrl(url) {
  if (!url) {
    return "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=75";
  }
  if (url.includes("images.unsplash.com") && !url.includes("w=")) {
    const separator = url.includes("?") ? "&" : "?";
    return `${url}${separator}auto=format&fit=crop&w=800&q=75`;
  }
  return url;
}

function ListingCard({ listing }) {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(() => isWishlisted(listing._id));

  function handleWishlistToggle(e) {
    e.stopPropagation();
    const updated = toggleWishlist(listing._id);
    setSaved(updated.includes(listing._id));
  }

  const imageUrl = optimizeCardImageUrl(listing.image?.[0]?.url);
  const ratingValue = listing.averageRateing;

  return (
    <article
      className="listing-card"
      onClick={() => navigate(`/listings/${listing._id}`)}
    >
      <div className="listing-image-container">
        <img
          src={imageUrl}
          alt={listing.title}
          className="listing-image"
          loading="lazy"
          decoding="async"
        />

        {listing.category && (
          <span className="listing-category-pill">{listing.category}</span>
        )}

        <button
          type="button"
          className={`wishlist-btn ${saved ? "is-saved" : ""}`}
          aria-label={saved ? "Remove from saved stays" : "Save stay"}
          onClick={handleWishlistToggle}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />
        </button>

        <div className="rating-badge">
          <Star size={14} fill="currentColor" />
          <span>{ratingValue > 0 ? ratingValue : "New"}</span>
        </div>
      </div>

      <div className="listing-content">
        <h3>{listing.title}</h3>

        <div className="listing-submeta">
          <div className="listing-location">
            <MapPin size={15} />
            <span>
              {listing.location}, {listing.country}
            </span>
          </div>
          {listing.maxGuests && (
            <span className="listing-guests-chip">
              <Users size={13} /> {listing.maxGuests}
            </span>
          )}
        </div>

        <div className="listing-footer">
          <div className="price">
            ₹{Number(listing.price || 0).toLocaleString("en-IN")}
            <span>/night</span>
          </div>

          <button
            type="button"
            className="view-btn"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/listings/${listing._id}`);
            }}
          >
            View
          </button>
        </div>
      </div>
    </article>
  );
}

export default ListingCard;
