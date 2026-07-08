import "./ReviewCard.css";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";

export default function ReviewCard({
  userName,
  profileImage,
  rating,
  comment,
  onDelete,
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

      <p className="review-comment">{comment}</p>
 {currentUser?.id === review.user._id && 
 (
      <div className="review-actions">
       
        <button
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