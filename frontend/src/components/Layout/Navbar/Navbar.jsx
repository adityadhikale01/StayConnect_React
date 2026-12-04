import { useState, useRef, useEffect } from "react";
import "./Navbar.css";
import { Globe, Heart, Menu, X, ShieldCheck, User as UserIcon, LogOut, PlusCircle } from "lucide-react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";

import { useAuth } from "../../../auth/useAuth.jsx";
import { logoutRequest } from "../../../utils/logoutRequest.jsx";
import { getWishlistIds } from "../../../utils/wishlistStorage.jsx";
import { prefetchListings } from "../../../utils/listingsCache.js";
import UserAvatar from "../../common/UserAvatar/UserAvatar.jsx";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [showDropdown, setShowDropdown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(() => getWishlistIds().length);

  const menuRef = useRef(null);

  const isHeroRoute = location.pathname === "/" || location.pathname === "/login" || location.pathname === "/register";
  const isSolidNav = !isHeroRoute || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncWishlist = (e) => {
      const ids = Array.isArray(e?.detail) ? e.detail : getWishlistIds();
      setWishlistCount(ids.length);
    };
    window.addEventListener("stayconnect:wishlist", syncWishlist);
    window.addEventListener("storage", syncWishlist);
    return () => {
      window.removeEventListener("stayconnect:wishlist", syncWishlist);
      window.removeEventListener("storage", syncWishlist);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleLogout() {
    try {
      await logoutRequest();
    } catch (err) {
      console.error(err);
    } finally {
      logout();
      navigate("/");
    }
  }

  return (
    <header className={`navbar ${isSolidNav ? "navbar--solid" : "navbar--transparent"}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          <div className="logo-circle">S</div>
          <span>StayConnect</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/listings" onMouseEnter={() => prefetchListings()}>
            Listings
          </NavLink>
          <NavLink to="/listings/new">Add Listing</NavLink>
        </nav>

        {/* Desktop Right */}
        <div className="navbar-right">
          <button
            type="button"
            className="icon-btn"
            title="Explore all stays"
            aria-label="Explore all stays"
            onMouseEnter={() => prefetchListings()}
            onClick={() => navigate("/listings")}
          >
            <Globe size={19} />
          </button>

          <button
            type="button"
            className="icon-btn wishlist-nav-btn"
            title="Saved stays"
            aria-label="Saved stays"
            onClick={() => navigate("/listings?saved=true")}
          >
            <Heart size={19} fill={wishlistCount > 0 ? "#ff385c" : "none"} color={wishlistCount > 0 ? "#ff385c" : "currentColor"} />
            {wishlistCount > 0 && <span className="wishlist-badge">{wishlistCount}</span>}
          </button>

          {currentUser ? (
            <div className="profile-menu" ref={menuRef}>
              <button
                type="button"
                className="profile-btn"
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                <UserAvatar
                  name={currentUser.name || "User"}
                  avatar={currentUser.avatar}
                  size="xs"
                />
                <span>{currentUser.name || "Profile"}</span>
              </button>

              {showDropdown && (
                <div className="profile-dropdown">
                  <div className="dropdown-user-meta">
                    <strong>{currentUser.name}</strong>
                    <small>{currentUser.email}</small>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigate("/profile");
                      setShowDropdown(false);
                    }}
                  >
                    <UserIcon size={16} />
                    Profile & Trips
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigate("/listings/new");
                      setShowDropdown(false);
                    }}
                  >
                    <PlusCircle size={16} />
                    Host a Stay
                  </button>

                  {currentUser.role === "admin" && (
                    <button
                      type="button"
                      onClick={() => {
                        navigate("/admin");
                        setShowDropdown(false);
                      }}
                    >
                      <ShieldCheck size={16} />
                      Admin Dashboard
                    </button>
                  )}

                  <button
                    type="button"
                    className="dropdown-logout-btn"
                    onClick={() => {
                      setShowDropdown(false);
                      handleLogout();
                    }}
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              className="profile-btn"
              onClick={() => navigate("/login")}
            >
              <UserIcon size={18} />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/listings" onClick={() => setMenuOpen(false)}>Listings</Link>
        <Link to="/listings?saved=true" onClick={() => setMenuOpen(false)}>
          Saved Stays {wishlistCount > 0 ? `(${wishlistCount})` : ""}
        </Link>
        <Link to="/listings/new" onClick={() => setMenuOpen(false)}>Add Listing</Link>

        <hr />

        {currentUser ? (
          <>
            <Link to="/profile" onClick={() => setMenuOpen(false)}>
              Profile ({currentUser.name})
            </Link>
            {currentUser.role === "admin" && (
              <Link to="/admin" onClick={() => setMenuOpen(false)}>
                Admin Dashboard
              </Link>
            )}
            <button
              type="button"
              className="mobile-logout-btn"
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" onClick={() => setMenuOpen(false)}>Sign In</Link>
            <Link to="/register" onClick={() => setMenuOpen(false)}>Sign Up</Link>
          </>
        )}
      </div>
    </header>
  );
}
