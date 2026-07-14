import "./ReviewSection.css";
import { Star } from "lucide-react";

const reviews = [
    {
        id: 1,
        name: "Aarav Sharma",
        location: "Mumbai",
        avatar:
            "https://i.pravatar.cc/150?img=11",
        rating: 5,
        review:
            "Absolutely loved the experience. The booking was seamless and the property exceeded our expectations.",
    },

    {
        id: 2,
        name: "Priya Patel",
        location: "Ahmedabad",
        avatar:
            "https://i.pravatar.cc/150?img=5",
        rating: 5,
        review:
            "StayConnect helped us find the perfect mountain stay. Everything was exactly as shown in the listing.",
    },

    {
        id: 3,
        name: "Rahul Verma",
        location: "Delhi",
        avatar:
            "https://i.pravatar.cc/150?img=15",
        rating: 4,
        review:
            "Great hosts, amazing support, and beautiful properties. I'll definitely book again.",
    },
];

function ReviewSection() {
    return (
        <section className="reviews-section">

            <div className="container">

                <div className="section-heading">

                    <span className="section-badge">
                        Testimonials
                    </span>

                    <h2>
                        Loved by Travelers
                    </h2>

                    <p>
                        Thousands of guests trust StayConnect to discover
                        memorable stays across India.
                    </p>

                </div>

                <div className="reviews-grid">

                    {reviews.map((review) => (

                        <article
                            key={review.id}
                            className="review-card"
                        >

                            <div className="review-header">

                                <img
                                    src={review.avatar}
                                    alt={review.name}
                                />

                                <div>

                                    <h3>{review.name}</h3>

                                    <span>
                                        {review.location}
                                    </span>

                                </div>

                            </div>

                            <div className="review-stars">

                                {[...Array(review.rating)].map((_, i) => (

                                    <Star
                                        key={i}
                                        size={18}
                                        fill="currentColor"
                                    />

                                ))}

                            </div>

                            <p className="review-text">

                                "{review.review}"

                            </p>

                        </article>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default ReviewSection;