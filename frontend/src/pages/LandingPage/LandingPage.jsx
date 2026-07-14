import './LandingPage.css';
import Hero from '../../components/Listing/Hero/Hero.jsx';
import {useLoaderData} from 'react-router-dom';
import FeaturedSection from '../../components/Listing/featuredListings/FeaturedSection.jsx';

function LandingPage() {
  
  return (
    <div className="landing-page">
      {/* Hero Section */}
     
        <Hero />
      

      {/* Featured Section */}
      {/* <section className="featured-section">
        <FeaturedSection featuredDestinations={featuredDestinations} />
      </section> */}
      <FeaturedSection />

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
