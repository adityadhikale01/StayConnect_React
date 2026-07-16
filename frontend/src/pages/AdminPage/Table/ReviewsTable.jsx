import "./ReviewsTable.css";
import { Star } from "lucide-react";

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

                        {reviews.map((review) => (

                            <tr key={review._id}>

                                <td data-label="User">

                                    <div className="review-user">

                                        <div className="review-avatar">
                                            {review.user.name.charAt(0)}
                                        </div>

                                        <div>

                                            <span className="review-name">
                                                {review.user.name}
                                            </span>

                                            <span className="review-email">
                                                {review.user.email}
                                            </span>

                                        </div>

                                    </div>

                                </td>

                                <td data-label="Listing">
                                    {review.listing.title || "Unknown"} <br />
                                    <span>{review.listing._id || "Unknown"}</span>
                                </td>

                                <td data-label="Rating">

                                    <span className="rating-badge-forReview">

                                        <Star
                                            size={15}
                                            fill="currentColor"
                                        />

                                        {review.rating}

                                    </span>

                                </td>

                                <td data-label="Comment">

                                    <span
                                        className="review-comment"
                                        title={review.comment}
                                    >
                                        {review.comment}
                                    </span>

                                </td>

                                <td data-label="Date">

                                    {new Date(
                                        review.createdAt
                                    ).toLocaleDateString("en-IN", {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                    })}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </section>
    );
}

export default ReviewsTable;