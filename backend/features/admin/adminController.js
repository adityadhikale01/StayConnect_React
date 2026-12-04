import User from "../user/users.js";
import Listing from "../listings/listingModel.js";
import Review from "../reviews/reviewModel.js";
import Booking from "../bookings/bookingModel.js";

export async function getAdminDashboard(req, res) {
  const [users, listings, reviews, bookings] = await Promise.all([
    User.find()
      .select("name email avatar role createdAt")
      .sort({ createdAt: -1 })
      .lean(),

    Listing.find()
      .select("title price location country category maxGuests image owner createdAt")
      .populate("owner", "name email role")
      .sort({ createdAt: -1 })
      .lean(),

    Review.find()
      .select("rating comment user listing createdAt")
      .populate("user", "name email avatar")
      .populate("listing", "title")
      .sort({ createdAt: -1 })
      .lean(),

    Booking.find()
      .select("listing user checkIn checkOut nights rooms guests totalPrice status createdAt")
      .populate("user", "name email avatar")
      .populate("listing", "title location price")
      .sort({ createdAt: -1 })
      .lean(),
  ]);

  res.status(200).json({
    success: true,

    stats: {
      totalUsers: users.length,
      totalListings: listings.length,
      totalReviews: reviews.length,
      totalBookings: bookings.length,
    },

    users,
    listings,
    reviews,
    bookings,
  });
}
