import { useState } from "react";
import "./Navbar.css";
import {
  Globe,
  Heart,
  Menu,
  X,
  User,
} from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { useNavigate} from "react-router-dom";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <a href="/" className="logo">
          <div className="logo-circle">S</div>
          <span>StayConnect</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="nav-links" >
          
          <NavLink to="/">Home</NavLink>
          <NavLink to="/listings">Listings</NavLink>
          <NavLink to="/listings/new">Add Listing</NavLink>
          
        </nav>

        {/* Desktop Right */}
        <div className="navbar-right">

          <button className="icon-btn">
            <Globe size={20} />
          </button>

          <button className="icon-btn">
            <Heart size={20} />
          </button>

          <button className="profile-btn"
          onClick={()=>{
            navigate('/login');
          }}
          >
            <User size={18} />
            <span>Sign In</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}

      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
      
          <Link to="/">Home</Link>
          <Link to="/listings">Listings</Link>
          <Link to="/listings/new">Add Listing</Link>
          

        <hr />
        <Link to="/profile">Profile</Link>
        <Link to="/login">Sign In</Link>
        <Link to="/register">Sign Up</Link>
      </div>
    </header>
  );
}
