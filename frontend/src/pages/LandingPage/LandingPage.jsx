import "./LandingPage.css";
import { useNavigate } from "react-router-dom";
import {
    ShieldCheck,
    Star,
    Headphones,
} from "lucide-react";

import Hero from "../../components/Listing/Hero/Hero";
import FeaturedSection from "../../components/Listing/featuredListings/FeaturedSection";
import ReviewSection from "../../components/Review/reviews section/ReviewSection";
function LandingPage() {

    const navigate = useNavigate();

    return (
        <main className="landing-page">

            {/* ================= HERO ================= */}

            <Hero />

            {/* Decorative Divider */}

            <div className="hero-divider">
                <svg
                    viewBox="0 0 1440 120"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,32L60,42.7C120,53,240,75,360,85.3C480,96,600,96,720,90.7C840,85,960,75,1080,64C1200,53,1320,43,1380,37.3L1440,32L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z"
                        fill="#f8fafc"
                    />
                </svg>
            </div>

            {/* ================= FEATURED ================= */}

            <FeaturedSection />

            {/* ================= WHY CHOOSE ================= */}

            <section className="LandingPageSection why-section">

                <div className="container">

                    <div className="section-heading">

                        <span className="section-badge">
                            Why StayConnect
                        </span>

                        <h2>
                            Everything You Need For
                            <br />
                            A Perfect Stay
                        </h2>

                        <p>
                            Trusted properties, verified hosts and
                            seamless booking experience across India.
                        </p>

                    </div>

                    <div className="features-grid">

                        <article className="feature-card">

                            <div className="feature-icon">
                                <ShieldCheck size={34} />
                            </div>

                            <h3>Verified Properties</h3>

                            <p>
                                Every property is carefully verified
                                to provide a safe and comfortable stay.
                            </p>

                        </article>

                        <article className="feature-card">

                            <div className="feature-icon">
                                <Star size={34} />
                            </div>

                            <h3>Trusted Reviews</h3>

                            <p>
                                Read genuine reviews from travelers
                                before booking your next destination.
                            </p>

                        </article>

                        <article className="feature-card">

                            <div className="feature-icon">
                                <Headphones size={34} />
                            </div>

                            <h3>24/7 Support</h3>

                            <p>
                                We're here whenever you need help
                                before, during or after your stay.
                            </p>

                        </article>

                    </div>

                </div>

            </section>

            {/* Decorative Divider */}
          
            <div className="hero-divider">
                <svg
                    viewBox="0 0 1440 120"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,32L60,42.7C120,53,240,75,360,85.3C480,96,600,96,720,90.7C840,85,960,75,1080,64C1200,53,1320,43,1380,37.3L1440,32L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z"
                        fill="#f8fafc"
                    />
                </svg>
            </div>

            {/* ================= REVIEWS ================= */}

            <ReviewSection />
            {/* ================= CTA ================= */}

            <section className="LandingPageSection cta-section">

                <div className="container">

                    <div className="cta-card">

                        <div className="cta-left">

                            <span className="section-badge">
                                Become a Host
                            </span>

                            <h2>
                                Turn Your Property Into
                                <br />
                                Your Next Income Source
                            </h2>

                            <p>
                                Join thousands of hosts who earn by
                                sharing unique stays with travelers
                                across India.
                            </p>

                        </div>

                        <div className="cta-right">

                            <button
                                className="cta-button"
                                onClick={() =>
                                    navigate("/listings/new")
                                }
                            >
                                Become a Host
                            </button>

                        </div>

                    </div>

                </div>

            </section>

            {/* Footer comes in Part 4 */}

        </main>
    );
}

export default LandingPage;
