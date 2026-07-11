import "./ProfilePage.css";
import { useLoaderData } from "react-router-dom";
import { User, Mail, CalendarDays, Home } from "lucide-react";

import ListingCard from "../../components/cards/ListingCard/ListingCard.jsx";


export default function ProfilePage() {
    
    const { user, listings, hostStats } = useLoaderData();
    console.log(user, listings, hostStats);
    let totalReviews = hostStats.totalReviews;
    let averageRating = hostStats.averageRating;
    return (
        <div className="profile-page">

            {/* Header */}

            <section className="profile-header">

                <div className="profile-avatar">
                    <User size={50} />
                </div>

                <div className="profile-info">

                    <h1>{user.username}</h1>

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

            </section>

            {/* Stats */}

            <section className="profile-stats">

                <div className="stat-card">
                    <Home size={24} />
                    <h2>{listings.length}</h2>
                    <p>Listings</p>
                </div>

                <div className="stat-card">
                    <h2>{totalReviews}</h2>
                    <p>Reviews</p>
                </div>

                <div className="stat-card">
                    <h2>⭐ {averageRating}</h2>
                    <p>Rating</p>
                </div>

            </section>

            {/* Listings */}

            <section className="my-listings">

                <div className="section-header">
                    <h2>My Listings</h2>
                </div>

                {listings.length === 0 ? (
                    <div className="empty-state">

                        <h3>No Listings Yet</h3>

                        <p>
                            Start hosting by creating your first listing.
                        </p>

                    </div>
                ) : (
                    <div className="listing-grid">

                        {listings.map((listing) => (
                            <ListingCard
                                key={listing._id}
                                listing={listing}
                            />
                        ))}

                    </div>
                )}

            </section>

        </div>
    );
}