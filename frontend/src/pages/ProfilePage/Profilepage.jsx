import { useState } from "react";
import { useLoaderData, Link, useFetcher } from "react-router-dom";
import {
  Mail,
  CalendarDays,
  Home,
  CalendarCheck2,
  MapPin,
  PlusCircle,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import "./ProfilePage.css";
import ListingCard from "../../components/cards/ListingCard/ListingCard.jsx";
import UserAvatar from "../../components/common/UserAvatar/UserAvatar.jsx";

function formatTripDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function BookingItemCard({ booking, isHostView = false }) {
  const fetcher = useFetcher();
  const isCancelling = fetcher.state !== "idle";
  const listing = booking.listing || {};
  const guest = booking.user || {};
  const imgUrl =
    listing.image?.[0]?.url ||
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6";

  const status = fetcher.data?.booking?.status || booking.status;

  function handleCancel() {
    if (!window.confirm("Are you sure you want to cancel this reservation?")) {
      return;
    }
    fetcher.submit(
      {},
      {
        method: "patch",
        action: `/bookings/${booking._id}/cancel`,
      }
    );
  }

  return (
    <article className="trip-card">
      <Link to={listing._id ? `/listings/${listing._id}` : "/listings"} className="trip-image-wrap">
        <img src={imgUrl} alt={listing.title || "Property"} />
        <span className={`trip-status ${status}`}>{status}</span>
      </Link>

      <div className="trip-body">
        <div className="trip-top">
          <Link to={listing._id ? `/listings/${listing._id}` : "/listings"}>
            <h3>{listing.title || "Booked Property"}</h3>
          </Link>
          <p className="trip-location">
            <MapPin size={14} />
            {listing.location}
            {listing.country ? `, ${listing.country}` : ""}
          </p>
        </div>

        {isHostView && guest.name && (
          <div className="trip-guest-row">
            <UserAvatar name={guest.name} avatar={guest.avatar} size="xs" />
            <div>
              <strong>{guest.name}</strong>
              <span> · {guest.email}</span>
            </div>
          </div>
        )}

        <div className="trip-meta-grid">
          <div>
            <span>Check-in</span>
            <strong>{formatTripDate(booking.checkIn)}</strong>
          </div>
          <div>
            <span>Check-out</span>
            <strong>{formatTripDate(booking.checkOut)}</strong>
          </div>
          <div>
            <span>Details</span>
            <strong>
              {booking.nights} night(s) · {booking.rooms} room(s) · {booking.guests} guest(s)
            </strong>
          </div>
          <div>
            <span>Total</span>
            <strong className="trip-price">
              ₹{Number(booking.totalPrice || 0).toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        {booking.specialRequests && (
          <p className="trip-request">
            <strong>Note:</strong> {booking.specialRequests}
          </p>
        )}

        {status === "confirmed" && (
          <div className="trip-actions">
            <button
              type="button"
              className="cancel-trip-btn"
              onClick={handleCancel}
              disabled={isCancelling}
            >
              <XCircle size={15} />
              {isCancelling ? "Cancelling..." : "Cancel Booking"}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default function ProfilePage() {
  const {
    user,
    listings = [],
    hostStats = { totalReviews: 0, averageRating: 0 },
    bookings = [],
    hostBookings = [],
  } = useLoaderData();

  const [activeTab, setActiveTab] = useState(
    bookings.length > 0 ? "bookings" : "listings"
  );

  const totalReviews = hostStats.totalReviews;
  const averageRating = hostStats.averageRating;

  return (
    <div className="profile-page">
      {/* Header */}
      <section className="profile-header">
        <UserAvatar
          name={user.name || "User"}
          avatar={user.avatar}
          size="xl"
          className="profile-avatar-badge"
        />

        <div className="profile-info">
          <div className="profile-name-row">
            <h1>{user.name}</h1>
            <span className={`profile-role-pill role-${user.role}`}>
              {user.role}
            </span>
          </div>

          <p>
            <Mail size={16} />
            {user.email}
          </p>

          <p>
            <CalendarDays size={16} />
            Member since{" "}
            {new Date(user.createdAt).toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        <div className="profile-header-actions">
          <Link to="/listings/new" className="profile-action-primary">
            <PlusCircle size={18} />
            Host a Stay
          </Link>
          {user.role === "admin" && (
            <Link to="/admin" className="profile-action-secondary">
              <ShieldCheck size={18} />
              Admin Panel
            </Link>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="profile-stats">
        <div className="stat-card">
          <CalendarCheck2 size={24} className="stat-icon-blue" />
          <h2>{bookings.length}</h2>
          <p>My Trips</p>
        </div>

        <div className="stat-card">
          <Home size={24} className="stat-icon-coral" />
          <h2>{listings.length}</h2>
          <p>Hosted Listings</p>
        </div>

        <div className="stat-card">
          <h2>{totalReviews}</h2>
          <p>Host Reviews</p>
        </div>

        <div className="stat-card">
          <h2>⭐ {averageRating || "—"}</h2>
          <p>Host Rating</p>
        </div>
      </section>

      {/* Tabs */}
      <div className="profile-tabs">
        <button
          type="button"
          className={`profile-tab-btn ${activeTab === "bookings" ? "active" : ""}`}
          onClick={() => setActiveTab("bookings")}
        >
          My Bookings ({bookings.length})
        </button>

        <button
          type="button"
          className={`profile-tab-btn ${activeTab === "listings" ? "active" : ""}`}
          onClick={() => setActiveTab("listings")}
        >
          My Listings ({listings.length})
        </button>

        {hostBookings.length > 0 && (
          <button
            type="button"
            className={`profile-tab-btn ${activeTab === "hostBookings" ? "active" : ""}`}
            onClick={() => setActiveTab("hostBookings")}
          >
            Guest Reservations ({hostBookings.length})
          </button>
        )}
      </div>

      {/* Tab Content */}
      {activeTab === "bookings" && (
        <section className="my-bookings">
          {bookings.length === 0 ? (
            <div className="empty-state">
              <h3>No Trips Booked Yet</h3>
              <p>Discover curated villas, mountain cabins, and beach stays across India.</p>
              <Link to="/listings" className="empty-cta-btn">
                Explore Stays
              </Link>
            </div>
          ) : (
            <div className="trips-grid">
              {bookings.map((booking) => (
                <BookingItemCard key={booking._id} booking={booking} />
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === "listings" && (
        <section className="my-listings">
          {listings.length === 0 ? (
            <div className="empty-state">
              <h3>No Listings Yet</h3>
              <p>Start hosting by creating your first listing.</p>
              <Link to="/listings/new" className="empty-cta-btn">
                Create Listing
              </Link>
            </div>
          ) : (
            <div className="listing-grid">
              {listings.map((listing) => (
                <ListingCard key={listing._id} listing={listing} />
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === "hostBookings" && (
        <section className="my-bookings">
          <div className="trips-grid">
            {hostBookings.map((booking) => (
              <BookingItemCard key={booking._id} booking={booking} isHostView />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
