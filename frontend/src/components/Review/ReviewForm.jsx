import { useFetcher } from "react-router-dom";
import { useState } from "react";
import "./ReviewForm.css";
import ErrorBlock from "../errorBlock/ErrorBlock.jsx";

export default function ReviewForm({ id }) {
  const fetcher = useFetcher();
  const isSubmitting = fetcher.state === "submitting";

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [error, setError] = useState("");
  const [comment, setComment] = useState("");
  const [prevFetcherState, setPrevFetcherState] = useState(fetcher.state);

  if (fetcher.state !== prevFetcherState) {
    setPrevFetcherState(fetcher.state);
    if (
      prevFetcherState !== "idle" &&
      fetcher.state === "idle" &&
      !fetcher.data?.errors &&
      !fetcher.data?.message
    ) {
      setRating(0);
      setHoverRating(0);
      setError("");
      setComment("");
    }
  }

  function handleSubmit(e) {
    if (!id) {
      e.preventDefault();
      setError("Listing ID is missing.");
      return;
    }

    if (rating === 0) {
      e.preventDefault();
      setError("Please select a rating.");
      return;
    }
  }

  return (
    <section className="review-form-card">
      <div className="review-header">
        <h2>Leave a Review</h2>
        <p>Share your experience to help future guests.</p>
      </div>

      {error && <div className="review-error">{error}</div>}
      <ErrorBlock
        errors={fetcher.data?.errors}
        messageToShow={fetcher.data?.message}
      />

      <fetcher.Form
        method="post"
        action={`/listings/${id}/reviews/new`}
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="rating" value={rating} />

        <label className="field-label">Your Rating</label>

        <div
          className={`rating-container ${
            error && rating === 0 ? "rating-error" : ""
          }`}
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className={`star ${
                star <= (hoverRating || rating) ? "active" : ""
              }`}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              onClick={() => {
                setRating(star);
                setError("");
              }}
            >
              ★
            </button>
          ))}

          <span className="rating-text">
            {rating === 0
              ? "Select rating"
              : ["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}
          </span>
        </div>

        <label className="field-label">Your Review</label>

        <textarea
          name="comment"
          value={comment}
          onChange={(e) => {
            setComment(e.target.value);
            if (error) setError("");
          }}
          placeholder="Share your experience..."
          rows="4"
          required
        />

        <button className="submit-btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit Review"}
        </button>
      </fetcher.Form>
    </section>
  );
}
