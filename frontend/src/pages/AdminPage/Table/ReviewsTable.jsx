import "./ReviewsTable.css";
import { Star } from "lucide-react";
import UserAvatar from "../../../components/common/UserAvatar/UserAvatar.jsx";

function ReviewsTable({ reviews }) {
  return (
    <section className="table-card">
      <div className="table-header">
        <h2>Reviews</h2>
        <span>{reviews.length} Reviews</span>
      </div>

      <div className="table-wrapper">
        <table className="reviews-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Listing</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {reviews.map((review) => {
              const userName = review.user?.name || "Anonymous";
              return (
                <tr key={review._id}>
                  <td data-label="User">
                    <div className="review-user">
                      <UserAvatar
                        name={userName}
                        avatar={review.user?.avatar}
                        size="sm"
                      />

                      <div>
                        <span className="review-name">{userName}</span>
                        <span className="review-email">
                          {review.user?.email || "N/A"}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td data-label="Listing">
                    {review.listing?.title || "Deleted Listing"}
                    <br />
                    <span className="listing-id">
                      #{review.listing?._id?.slice(-6) || "N/A"}
                    </span>
                  </td>

                  <td data-label="Rating">
                    <span className="rating-badge-forReview">
                      <Star size={15} fill="currentColor" />
                      {review.rating}
                    </span>
                  </td>

                  <td data-label="Comment">
                    <span className="review-comment" title={review.comment}>
                      {review.comment}
                    </span>
                  </td>

                  <td data-label="Date">
                    {new Date(review.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ReviewsTable;
