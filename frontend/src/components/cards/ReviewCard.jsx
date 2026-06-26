import "./ReviewCard.css";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

export default function ReviewCard({
  userName,
  profileImage,
  rating,
  comment,
}) {
  return (
    <div className="review-card">

      <div className="review-header">

        <div className="review-user">

          <img
            src={profileImage}
            alt={userName}
            className="review-avatar"
          />

          <div>

            <h3>{userName}</h3>

            <div className="review-rating">

              <StarRoundedIcon className="star-icon" />

              <span>{rating}</span>

            </div>

          </div>

        </div>

      </div>

      <p className="review-comment">
        {comment}
      </p>

    </div>
  );
}