import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import connectDB from "./config/db.js";
import reviewRoutes from "./features/reviews/reviewRouter.js";
import listingRoutes from "./features/listings/listingRoutes.js";
import userRouter from "./features/user/userRoutes.js";
import adminRouter from "./features/admin/adminRoute.js";
import {
  listingBookingRouter,
  bookingRouter,
} from "./features/bookings/bookingRoutes.js";
import Listing from "./features/listings/listingModel.js";
import { WrapAsync } from "./utils/WrapAsync.js";

const app = express();
const isProd = process.env.NODE_ENV === "production";

if (isProd) {
  app.set("trust proxy", 1);
}

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// Cors allows cross-origin requests with HTTP-only credentials/cookies
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// Cookie parser is required so refreshToken cookies can be read
app.use(cookieParser());

// Middlewares used to parse JSON and form-urlencoded request bodies
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Morgan logs incoming HTTP requests
app.use(morgan(isProd ? "combined" : "dev"));

app.get("/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.status(dbConnected ? 200 : 503).json({
    success: dbConnected,
    status: dbConnected ? "ok" : "degraded",
    database: dbConnected ? "connected" : "disconnected",
  });
});

app.get(
  "/home",
  WrapAsync(async (req, res) => {
    const featuredDestinations = await Listing.find()
      .select("title price location country category image")
      .limit(6)
      .lean();

    res.status(200).json({
      success: true,
      listing: featuredDestinations,
      listings: featuredDestinations,
    });
  })
);

app.use("/listings", listingRoutes);
app.use("/listings/:id", reviewRoutes);
app.use("/listings/:id/bookings", listingBookingRouter);
app.use("/bookings", bookingRouter);
app.use("/users", userRouter);
app.use("/admin", adminRouter);

// 404 handler for unknown API routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Centralized error handler covering ExpressError, Multer, Cloudinary, MongoDB, and JWT errors
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || err.statuscode || err.status || 500;
  let message = err.message || "Internal server error.";
  let errors;

  // Malformed JSON request payload
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    statusCode = 400;
    message = "Invalid JSON payload.";
  }

  // Multer upload validation errors (e.g. file too large)
  if (err.name === "MulterError") {
    statusCode = 400;
    message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Uploaded image must be smaller than 5MB."
        : err.message || "File upload error.";
  }

  // Cloudinary / image format rejection
  if (err.http_code && !err.statusCode) {
    statusCode = err.http_code >= 400 && err.http_code < 500 ? 400 : 502;
    message =
      err.message || "Image upload service error. Please verify your image file.";
  }

  // Mongoose invalid ObjectId
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path || "identifier"} format.`;
  }

  // Mongoose schema validation failure
  if (err.name === "ValidationError") {
    statusCode = 400;
    errors = Object.values(err.errors || {}).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    message = errors[0]?.message || "Database validation failed.";
  }

  // MongoDB duplicate unique field
  if (err.code === 11000) {
    statusCode = 409;
    const duplicateField = Object.keys(err.keyValue || {})[0] || "record";
    message = `A record with that ${duplicateField} already exists.`;
  }

  // MongoDB connectivity / selection errors
  if (
    err.name === "MongoServerSelectionError" ||
    err.name === "MongoNetworkError"
  ) {
    statusCode = 503;
    message = "Database service is temporarily unavailable. Please try again.";
  }

  // JWT verification failures
  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Session token expired. Please sign in again.";
  } else if (err.name === "JsonWebTokenError" || err.name === "NotBeforeError") {
    statusCode = 401;
    message = "Invalid authentication token.";
  }

  if (statusCode >= 500) {
    console.error("Server Error:", err);
    if (isProd) {
      message = "Something went wrong on the server. Please try again later.";
    }
  }

  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors ? { errors } : {}),
  });
});

connectDB().catch((err) => {
  console.error("MongoDB connection error:", err.message);
});

const PORT = isProd ? process.env.PORT || 3000 : 3000;
app.listen(PORT, () => {
  console.log(`Server Running on port ${PORT}`);
});
