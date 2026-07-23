import "./ListingCard.css";
import { MapPin, Heart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
function ListingCard({ listing }) {
    const navigate = useNavigate();
  return (
    <article className="listing-card" 
     onClick={() => navigate(`/listings/${listing._id}`)}>

      <div className="listing-image-container">

        <img
          src={listing.image[0].url}
          alt={listing.title}
          className="listing-image"
        />

        <button className="wishlist-btn">
          <Heart size={18} />
        </button>

        <div className="rating-badge">
          <Star size={14} fill="currentColor" />
          <span>{listing.averageRateing}</span>
        </div>

      </div>

      <div className="listing-content">

        <h3>{listing.title}</h3>

        <div className="listing-location">
          <MapPin size={16} />
          <span>
            {listing.location}, {listing.country}
          </span>
        </div>

        <div className="listing-footer">

          <div className="price">
            ₹{listing.price}
            <span>/night</span>
          </div>

          <button className="view-btn">
            View
          </button>

        </div>

      </div>

    </article>
  );
}

export default ListingCard;