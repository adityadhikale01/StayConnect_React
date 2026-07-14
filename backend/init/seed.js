import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import connectDB from "../config/db.js";

import Listing from "../features/listings/listingModel.js";
import User from "../features/user/users.js";
import Review from "../features/reviews/reviewModel.js";

import listings from "./data.js";

dotenv.config();

await connectDB();

try {
    console.log("Deleting old data...");

    await Review.deleteMany({});
    await Listing.deleteMany({});
    await User.deleteMany({});
    const AdminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    console.log("Creating demo users...");
    const admin = await User.create({
    name: "StayConnect Admin",
    email: "admin@stayconnect.com",
    password: AdminPassword,
    role: "admin",
    });
    const hashedPassword = await bcrypt.hash("123456", 10);

    const host = await User.create({
        name: "Demo Host",
        email: "host@stayconnect.com",
        password: hashedPassword,
        role: "host",
    });

    const guests = await User.insertMany([
        {
            name: "Ramesh Doe",
            email: "ramesh@example.com",
            password: hashedPassword,
        },
        {
            name: "Rahul Smith",
            email: "rahul@example.com",
            password: hashedPassword,
        },
        {
            name: "Bhaumik Brown",
            email: "bhuamik@example.com",
            password: hashedPassword,
        },
        {
            name: "Emily Johnson",
            email: "emily@example.com",
            password: hashedPassword,
        },
        {
            name: "Michael Davis",
            email: "michael@example.com",
            password: hashedPassword,
        },
    ]);

    console.log("Creating listings...");

    const listingsWithOwner = listings.map((listing) => ({
        ...listing,
        owner: host._id,
    }));

    const createdListings = await Listing.insertMany(listingsWithOwner);

    console.log("Creating reviews...");

    const comments = [
        "Amazing stay!",
        "Loved the location.",
        "Very clean and comfortable.",
        "Excellent host.",
        "Would definitely come again.",
        "Worth every penny.",
        "Beautiful property.",
        "Highly recommended!",
        "Great experience overall.",
        "Perfect for families.",
    ];

    for (const listing of createdListings) {
        const reviewCount = Math.floor(Math.random() * 4) + 2; // 2–5 reviews

        for (let i = 0; i < reviewCount; i++) {
            const guest =
                guests[Math.floor(Math.random() * guests.length)];

            const review = await Review.create({
                rating: Math.floor(Math.random() * 3) + 3, // 3–5
                comment:
                    comments[
                        Math.floor(Math.random() * comments.length)
                    ],
                user: guest._id,
                listing: listing._id,
            });

            listing.reviews.push(review._id);
        }

        await listing.save();
    }

    console.log("====================================");
    console.log("Database Seeded Successfully ✅");
    console.log("====================================");
    console.log("Host Login");
    console.log("Email: host@stayconnect.com");
    console.log("Password: 123456");
    console.log("====================================");

    process.exit(0);
} catch (error) {
    console.error(error);
    process.exit(1);
}