import "./Footer.css";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company */}

        <div className="footer-section">
          <div className="footer-logo">
            <div className="logo-circle">S</div>
            <h2>StayConnect</h2>
          </div>

          <p>
            Discover unique stays across the world. From cozy apartments
            to luxury villas, StayConnect helps travelers find their
            perfect destination.
          </p>

          <div className="social-links">
            <a href="#"><Facebook size={20} /></a>
            <a href="#"><Instagram size={20} /></a>
            <a href="#"><Twitter size={20} /></a>
            <a href="#"><Linkedin size={20} /></a>
          </div>
        </div>

        {/* Explore */}

        <div className="footer-section">
          <h3>Explore</h3>

          <a href="/">Home</a>
          <a href="/listings">Listings</a>
          <a href="/destinations">Destinations</a>
          <a href="/about">About Us</a>
        </div>

        {/* Support */}

        <div className="footer-section">
          <h3>Support</h3>

          <a href="/">Help Center</a>
          <a href="/">Privacy Policy</a>
          <a href="/">Terms & Conditions</a>
          <a href="/">FAQs</a>
        </div>

        {/* Contact */}

        <div className="footer-section">

          <h3>Contact</h3>

          <div className="contact-item">
            <Mail size={18} />
            <span>support@stayconnect.com</span>
          </div>

          <div className="contact-item">
            <Phone size={18} />
            <span>+91 98765 43210</span>
          </div>

          <div className="contact-item">
            <MapPin size={18} />
            <span>Nashik, Maharashtra</span>
          </div>

        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} StayConnect. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;