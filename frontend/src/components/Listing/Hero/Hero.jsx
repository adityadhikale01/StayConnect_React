import "./Hero.css";
import SearchBar from "./SearchBar.jsx";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <span className="hero-badge">
          Discover Your Perfect Stay
        </span>

        <h1>
          Find Your Next
          <span> Unforgettable Stay</span>
        </h1>

        <p>
          Explore handpicked villas, apartments, cabins and unique
          accommodations across India.
        </p>

        <SearchBar />
      </div>

      <div className="scroll-indicator">
        Scroll
      </div>
    </section>
  );
}