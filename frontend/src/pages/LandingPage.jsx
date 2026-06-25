import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Your Perfect Stay Awaits</h1>
          <p>Explore unique accommodations in stunning destinations worldwide</p>
          
          <form className="search-form" onSubmit={(e) => {
            e.preventDefault();
            console.log('Search submitted');
          }}>
            <div className="form-group">
              <label htmlFor="destination">Destination</label>
              <input 
                id="destination"
                type="text" 
                placeholder="Where are you going?" 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="checkin">Check-in</label>
              <input 
                id="checkin"
                type="date" 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="checkout">Check-out</label>
              <input 
                id="checkout"
                type="date" 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="guests">Guests</label>
              <select id="guests">
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4+ Guests</option>
              </select>
            </div>
            
            <button type="submit" className="search-button">
              Search
            </button>
          </form>
        </div>
      </section>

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
