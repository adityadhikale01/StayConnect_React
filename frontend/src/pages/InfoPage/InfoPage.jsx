import { Link } from "react-router-dom";
import { ShieldCheck, Mail, MapPin, Compass } from "lucide-react";
import "./InfoPage.css";

const CONTENT_BY_TOPIC = {
  about: {
    badge: "About StayConnect",
    title: "Curated Stays, Trusted Connections",
    subtitle:
      "StayConnect brings together travelers and independent property hosts across India with transparent pricing, verified reviews, and effortless reservations.",
    cards: [
      {
        title: "Handpicked Properties",
        body: "From coastal Goa villas to mountain cabins in Manali and backwater houseboats in Kerala, every listing includes detailed amenities, maps, and verified host profiles.",
      },
      {
        title: "Seamless Booking",
        body: "Check real-time availability, calculate multi-night totals upfront, and manage upcoming trips directly from your personal profile.",
      },
      {
        title: "Host Empowerment",
        body: "Publish your stay in minutes with automated geocoding, Cloudinary photo uploads, and instant guest reservation tracking.",
      },
    ],
  },
  contact: {
    badge: "24/7 Support",
    title: "Get in Touch with StayConnect",
    subtitle:
      "Have a question about an upcoming reservation, hosting a property, or account access? Our support team in Pune is happy to help.",
    cards: [
      {
        title: "Email Support",
        body: "Reach our hospitality support desk anytime at support@stayconnect.com for booking assistance or host onboarding.",
      },
      {
        title: "Pune Headquarters",
        body: "StayConnect Hospitality Tech, Pune, Maharashtra, India · Support Hours: Mon–Sun, 24/7.",
      },
      {
        title: "Phone Assistance",
        body: "Speak directly with our team at +91 9876543210 for urgent check-in or reservation inquiries.",
      },
    ],
  },
  privacy: {
    badge: "Privacy & Trust",
    title: "Your Privacy & Security Matter",
    subtitle:
      "StayConnect uses industry-standard encryption, HTTP-only refresh token cookies, and role-based access control to keep your account and bookings protected.",
    cards: [
      {
        title: "Account & Session Security",
        body: "Passwords are securely hashed with bcrypt and authenticated sessions use short-lived JWT access tokens paired with HTTP-only refresh cookies.",
      },
      {
        title: "Booking & Review Data",
        body: "Reservation details and reviews are stored securely in MongoDB and shared only with the relevant host or guest for trip coordination.",
      },
      {
        title: "Wishlist Preferences",
        body: "Saved stays on your device are stored locally in your browser so you can curate trips at any time.",
      },
    ],
  },
};

export default function InfoPage({ topic = "about" }) {
  const data = CONTENT_BY_TOPIC[topic] || CONTENT_BY_TOPIC.about;

  return (
    <div className="info-page">
      <div className="info-hero">
        <span className="info-badge">{data.badge}</span>
        <h1>{data.title}</h1>
        <p>{data.subtitle}</p>
        <div className="info-hero-actions">
          <Link to="/listings" className="info-primary-btn">
            <Compass size={18} />
            Explore Stays
          </Link>
          <Link to="/listings/new" className="info-secondary-btn">
            Become a Host
          </Link>
        </div>
      </div>

      <div className="info-cards-grid">
        {data.cards.map((card) => (
          <article className="info-card" key={card.title}>
            <div className="info-card-icon">
              {topic === "contact" ? (
                <Mail size={22} />
              ) : topic === "privacy" ? (
                <ShieldCheck size={22} />
              ) : (
                <MapPin size={22} />
              )}
            </div>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
