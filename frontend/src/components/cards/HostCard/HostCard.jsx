import "./HostCard.css";

import StarRoundedIcon from "@mui/icons-material/StarRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";

export default function HostCard({
  hostName,
  hostImage,
  yearsHosting,
  rating,
  reviews,
  description,
}) {
  return (
    <section className="host-card">

      <div className="host-top">

        <div className="host-profile">

          <img
            src={hostImage}
            alt={hostName}
            className="host-avatar"
          />

          <div>

            <h2>Hosted by {hostName}</h2>

            <p>
              {yearsHosting} years hosting · Superhost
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
            <StarRoundedIcon
              fontSize="small"
              className="star"
            />
            {rating}
          </h3>
          <span>Rating</span>
        </div>

        <div className="stat">
          <h3>100%</h3>
          <span>Response Rate</span>
        </div>

      </div>

      <div className="host-divider" />

      <p className="host-description">
        {description}
      </p>

      <button className="contact-host-btn">
        Contact Host
      </button>

    <div className="mobile-host-summary">

    <div className="mobile-host-left">

        <img
            src={hostImage}
            alt={hostName}
            className="mobile-host-avatar"
        />

        <div>

            <div className="mobile-host-name">
                Hosted by {hostName}
            </div>

            <div className="mobile-host-rating">
                ⭐ {rating} • {reviews} Reviews
            </div>

        </div>

    </div>

</div>



    </section>
  );
}