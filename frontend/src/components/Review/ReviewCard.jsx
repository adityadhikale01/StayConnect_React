import "./ReviewCard.css";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { useAuth } from "../../auth/useAuth.jsx";
import UserAvatar from "../common/UserAvatar/UserAvatar.jsx";

export default function ReviewCard({ review, onDelete }) {
  const { currentUser } = useAuth();
  const userName = review.user?.name || "Anonymous";
  const userAvatar = review.user?.avatar || null;
  const comment = review.comment || "No comment provided.";
  const rating = review.rating || 0;
  const reviewOwner = review.user?._id || null;

  return (
    <div className="review-card">
      <div className="review-header">
        <div className="review-user">
          <UserAvatar name={userName} avatar={userAvatar} size="md" />

          <div>
            <h3>{userName}</h3>

            <div className="review-rating">
              <StarRoundedIcon className="star-icon" />
              <span>{rating}</span>
            </div>
          </div>
        </div>
      </div>

      <p className="review-comment">{comment}</p>
      {currentUser?._id === reviewOwner && (
        <div className="review-actions">
          <button
            type="button"
            className="delete-review-btn"
            onClick={onDelete}
          >
            <DeleteOutlineRoundedIcon fontSize="small" />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
