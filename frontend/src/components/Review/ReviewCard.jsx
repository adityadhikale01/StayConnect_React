import "./ReviewCard.css";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { useAuth } from "../../auth/useAuth.jsx";
export default function ReviewCard({
  review,
  onDelete,
}) {
  const { currentUser } = useAuth();
  const UserName = review.user?.name || "Anonymous";
  const profileImage= review.user?.profileImage || "https://randomuser.me/api/portraits/women/65.jpg";
  const comment= review.comment || "No comment provided.";
  const rating= review.rating || 0;
  const reviewOwner= review.user?._id || null;
  
  return (
    <div className="review-card">
      <div className="review-header">
        <div className="review-user">
          <img
            src={profileImage}
            alt={UserName}
            className="review-avatar"
          />

          <div>
            <h3>{UserName}</h3>

            <div className="review-rating">
              <StarRoundedIcon className="star-icon" />
              <span>{rating}</span>
            </div>
          </div>
        </div>
      </div>

      <p className="review-comment">{comment}</p>
 {currentUser?._id === reviewOwner && 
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