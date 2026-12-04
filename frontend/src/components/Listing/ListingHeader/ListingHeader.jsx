import { useState } from "react";
import "./ListingHeader.css";

import StarRoundedIcon from "@mui/icons-material/StarRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import IosShareOutlinedIcon from "@mui/icons-material/IosShareOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

import { isWishlisted, toggleWishlist } from "../../../utils/wishlistStorage.jsx";

export default function ListingHeader({
  listingId,
  title,
  rating,
  reviews,
  location,
  country,
}) {
  const [saved, setSaved] = useState(() => isWishlisted(listingId));
  const [copied, setCopied] = useState(false);

  function handleSave() {
    if (!listingId) return;
    const updated = toggleWishlist(listingId);
    setSaved(updated.includes(listingId));
  }

  async function handleShare() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      setCopied(false);
    }
  }

  function scrollToReviews() {
    const el = document.getElementById("reviews");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section className="listing-header">
      <div className="listing-header-top">
        <h1 className="listing-title">{title}</h1>

        <div className="listing-actions">
          <button type="button" className="action-btn" onClick={handleShare}>
            {copied ? (
              <CheckRoundedIcon fontSize="small" style={{ color: "#16a34a" }} />
            ) : (
              <IosShareOutlinedIcon fontSize="small" />
            )}
            <span>{copied ? "Copied!" : "Share"}</span>
          </button>

          <button
            type="button"
            className={`action-btn ${saved ? "action-btn--saved" : ""}`}
            onClick={handleSave}
          >
            {saved ? (
              <FavoriteRoundedIcon fontSize="small" style={{ color: "#ff385c" }} />
            ) : (
              <FavoriteBorderOutlinedIcon fontSize="small" />
            )}
            <span>{saved ? "Saved" : "Save"}</span>
          </button>
        </div>
      </div>

      <div className="listing-meta">
        <div className="rating-group">
          <StarRoundedIcon className="star-icon" fontSize="small" />
          <span>{rating > 0 ? rating : "New"}</span>
          <span className="dot">•</span>
          <button
            type="button"
            className="reviews reviews-link-btn"
            onClick={scrollToReviews}
          >
            {reviews} {reviews === 1 ? "review" : "reviews"}
          </button>
        </div>

        <span className="dot">•</span>

        <div className="location-group">
          <LocationOnOutlinedIcon fontSize="small" className="location-icon" />
          <span>
            {location}, {country}
          </span>
        </div>
      </div>
    </section>
  );
}
