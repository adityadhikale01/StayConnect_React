import mongoose from "mongoose";
import User from "./users.js";
import bcrypt from "bcryptjs";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/tokenUtils.js";
import calculateHostStats from "../../utils/HostStats.js";
import listingReviewsStats from "../../utils/listingReviewsStats.js";
import Listing from "../listings/listingModel.js";
import Booking from "../bookings/bookingModel.js";

function getRefreshCookieOptions(includeMaxAge = true) {
  const isProd = process.env.NODE_ENV === "production";
  const options = {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
  };
  if (includeMaxAge) {
    options.maxAge = 7 * 24 * 60 * 60 * 1000;
  }
  return options;
}

export async function loginUser(req, res) {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = req.body?.password;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required.",
    });
  }

  const user = await User.findOne({ email })
    .select("_id name email password avatar role")
    .lean();

  if (!user) {
    return res.status(400).json({
      success: false,
      message: "User not found!",
    });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({
      success: false,
      message: "Invalid password.",
    });
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  res.cookie("refreshToken", refreshToken, getRefreshCookieOptions(true));

  return res.status(200).json({
    accessToken,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      role: user.role,
    },
    message: "Login successful!",
    success: true,
  });
}

export async function refreshAccessToken(req, res) {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({
      success: false,
      message: "Refresh token missing",
    });
  }

  let decoded;
  try {
    decoded = verifyRefreshToken(refreshToken);
  } catch (err) {
    return res.status(401).json({
      success: false,
      message:
        err.name === "TokenExpiredError"
          ? "Refresh token expired. Please login again."
          : "Invalid refresh token.",
    });
  }

  const user = await User.findById(decoded.id).select("_id role").lean();

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "User not found",
    });
  }

  const accessToken = generateAccessToken(user);

  return res.status(200).json({
    message: "Access token refreshed successfully",
    success: true,
    accessToken,
  });
}

export async function registerUser(req, res) {
  const { name, password } = req.body;
  const email = req.body.email.trim().toLowerCase();

  const existingUser = await User.findOne({ email }).select("_id").lean();

  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "User already exists with that email",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({
    name,
    email,
    password: hashedPassword,
  });
  await newUser.save();

  return res.status(201).json({
    success: true,
    message: "User registered successfully",
  });
}

export function logoutUser(req, res) {
  res.clearCookie("refreshToken", getRefreshCookieOptions(false));

  return res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
}

export async function getProfile(req, res) {
  const userId = req.user.id;

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(401).json({
      success: false,
      message: "Invalid user session.",
    });
  }

  const [user, listings, bookings, hostBookings] = await Promise.all([
    User.findById(userId).select("-password").lean(),
    Listing.find({ owner: userId }).populate("reviews", "rating").lean(),
    Booking.find({ user: userId })
      .populate("listing", "title location country image price")
      .populate("host", "name email avatar")
      .sort({ createdAt: -1 })
      .lean(),
    Booking.find({ host: userId })
      .populate("listing", "title location country image price")
      .populate("user", "name email avatar")
      .sort({ createdAt: -1 })
      .lean(),
  ]);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found.",
    });
  }

  listings.forEach((listing) => {
    listing.averageRateing = listingReviewsStats(listing);
  });

  const hostStats = calculateHostStats(listings);

  return res.status(200).json({
    success: true,
    message: "Profile fetched successfully.",
    user,
    listings,
    hostStats,
    bookings,
    hostBookings,
  });
}
