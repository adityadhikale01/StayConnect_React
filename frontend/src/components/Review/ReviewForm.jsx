import { Form, useNavigation } from "react-router-dom";
import { useState } from "react";
import "./ReviewForm.css";

export default function ReviewForm() {
  const [rating, setRating] = useState(0);
  const navigation = useNavigation();

  return (
    <section className="review-form">
      <h2>Leave a Review</h2>

      <Form method="post">
        <input type="hidden" name="rating" value={rating} />

        <div className="rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              className={`star ${star <= rating ? "active" : ""}`}
              onClick={() => setRating(star)}
            >
              ★
            </button>
          ))}
        </div>

        <textarea
          name="comment"
          placeholder="Share your experience..."
          rows="5"
          required
        />

        <button
          className="submit-btn"
          type="submit"
          disabled={navigation.state === "submitting"}
        >
          {navigation.state === "submitting"
            ? "Submitting..."
            : "Submit Review"}
        </button>
      </Form>
    </section>
  );
}