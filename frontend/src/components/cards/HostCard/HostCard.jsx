import { useState } from "react";
import "./HostCard.css";

import StarRoundedIcon from "@mui/icons-material/StarRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import UserAvatar from "../../common/UserAvatar/UserAvatar.jsx";

export default function HostCard({
  hostName = "Host",
  hostImage = null,
  hostEmail = "",
  yearsHosting = 1,
  rating = 0,
  reviews = 0,
  description,
}) {
  const [showContact, setShowContact] = useState(false);

  return (
    <section className="host-card">
      <div className="host-top">
        <div className="host-profile">
          <UserAvatar
            name={hostName}
            avatar={hostImage}
            size="lg"
            className="host-avatar-badge"
          />

          <div>
            <h2>Hosted by {hostName}</h2>
            <p>
              {yearsHosting} {yearsHosting === 1 ? "year" : "years"} hosting · Verified Host
            </p>
          </div>
        </div>

        <VerifiedRoundedIcon className="verified-icon" />
      </div>

      <div className="host-divider" />

      <div className="host-stats">
        <div className="stat">
          <h3>{reviews}</h3>
          <span>Reviews</span>
        </div>

        <div className="stat">
          <h3>
            <StarRoundedIcon fontSize="small" className="star" />
            {rating > 0 ? rating : "New"}
          </h3>
          <span>Rating</span>
        </div>

        <div className="stat">
          <h3>100%</h3>
          <span>Response Rate</span>
        </div>
      </div>

      <div className="host-divider" />

      <p className="host-description">{description}</p>

      <div className="host-contact-area">
        <button
          type="button"
          className="contact-host-btn"
          onClick={() => setShowContact((prev) => !prev)}
        >
          {showContact ? "Hide Contact Info" : "Contact Host"}
        </button>

        {showContact && (
          <div className="host-contact-panel">
            <MailOutlineRoundedIcon fontSize="small" />
            <span>
              {hostEmail ? (
                <a href={`mailto:${hostEmail}`}>{hostEmail}</a>
              ) : (
                "Direct messaging is available after booking confirmation."
              )}
            </span>
          </div>
        )}
      </div>

      <div className="mobile-host-summary">
        <div className="mobile-host-left">
          <UserAvatar name={hostName} avatar={hostImage} size="md" />

          <div>
            <div className="mobile-host-name">Hosted by {hostName}</div>
            <div className="mobile-host-rating">
              ⭐ {rating > 0 ? rating : "New"} • {reviews} Reviews
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
