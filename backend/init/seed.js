import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import Listing from "../features/listings/listingModel.js";
import listings from "./data.js";
import User from "../features/user/users.js";
import Review from "../features/reviews/reviewModel.js";
dotenv.config();

await connectDB();

try {
  await Listing.deleteMany({});
  await Review.deleteMany({});

  await Listing.insertMany(listings);
  

  console.log("Listings Seeded Successfully ✅");

  process.exit();
} catch (err) {
  console.error(err);
  process.exit(1);
}