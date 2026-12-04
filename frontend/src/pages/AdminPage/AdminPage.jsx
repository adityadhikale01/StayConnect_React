import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import { Users, Home, Star, CalendarCheck2 } from "lucide-react";

import AdminHeader from "./Admin_header/AdminHeader";
import StatsCard from "./StatsCard/StatsCard";
import DashboardTabs from "./DashboardTabs/DashboardTabs";
import UsersTable from "./Table/UsersTable";
import ListingsTable from "./Table/ListingsTable";
import ReviewsTable from "./Table/ReviewsTable";
import BookingsTable from "./Table/BookingsTable";

import "./AdminPage.css";

export default function AdminPage() {
  const { stats, users = [], listings = [], reviews = [], bookings = [] } =
    useLoaderData();

  const [activeTab, setActiveTab] = useState("users");

  return (
    <div className="admin-page">
      <AdminHeader />

      <div className="stats-grid">
        <StatsCard
          icon={Users}
          title="Total Users"
          value={stats.totalUsers}
          color="#3B82F6"
        />

        <StatsCard
          icon={Home}
          title="Total Listings"
          value={stats.totalListings}
          color="#10B981"
        />

        <StatsCard
          icon={CalendarCheck2}
          title="Total Bookings"
          value={stats.totalBookings ?? bookings.length}
          color="#6366F1"
        />

        <StatsCard
          icon={Star}
          title="Total Reviews"
          value={stats.totalReviews}
          color="#F59E0B"
        />
      </div>

      <DashboardTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        counts={{
          users: users.length,
          listings: listings.length,
          bookings: bookings.length,
          reviews: reviews.length,
        }}
      />

      {activeTab === "users" && <UsersTable users={users} />}
      {activeTab === "listings" && <ListingsTable listings={listings} />}
      {activeTab === "bookings" && <BookingsTable bookings={bookings} />}
      {activeTab === "reviews" && <ReviewsTable reviews={reviews} />}
    </div>
  );
}
