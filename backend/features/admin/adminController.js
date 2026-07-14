import User from "../user/users.js";
import Listing from "../listings/listingModel.js";
import Review from "../reviews/reviewModel.js";

export async function getAdminDashboard(req, res) {
      
        const [users, listings, reviews] = await Promise.all([
            User.find()
                .select("-password")
                .sort({ createdAt: -1 }),

            Listing.find()
                .populate("owner", "name email role")
                .sort({ createdAt: -1 }),

            Review.find()
                .populate("user", "name email avtar")
                .populate("listing", "title")
                .sort({ createdAt: -1 }),
        ]);

        res.status(200).json({
            success: true,

            stats: {
                totalUsers: users.length,
                totalListings: listings.length,
                totalReviews: reviews.length,
            },

            users,
            listings,
            reviews,
        });

  
}