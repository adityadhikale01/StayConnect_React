import './LandingPage.css';
import Hero from '../../components/Listing/Hero/Hero.jsx';
function LandingPage() {
  return (
    <div className="landing-page">
      {/* Hero Section */}
     
        <Hero />
      

      {/* Featured Section */}
      <section className="featured-section">
        <div className="container">
          <h2>Featured Destinations</h2>
          <div className="destinations-grid">
            {['Paris', 'Tokyo', 'New York', 'Barcelona', 'Dubai', 'Sydney'].map((city, index) => (
              <div key={index} className="destination-card">
                <div className="destination-image">📍</div>
                <h3>{city}</h3>
                <p>{Math.floor(Math.random() * 500) + 100} properties</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Host?</h2>
          <p>Start earning by sharing your space with travelers around the world</p>
          <button className="cta-button">Become a Host</button>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
