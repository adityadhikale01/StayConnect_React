import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import cookieParser from "cookie-parser";

import reviewRoutes from "./features/reviews/reviewRouter.js";
import listingRoutes from "./features/listings/listingRoutes.js";
import userRouter from "./features/user/userRoutes.js"
import adminRouter from "./features/admin/adminRoute.js"
import Listing from "./features/listings/listingModel.js";
import { WrapAsync } from "./utils/WrapAsync.js";
import morgan from "morgan";

const app = express();

//Cors is used to allow cross origin resource sharing means we can send request from one origin to another
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);  

//If credential is not true then cookie will not be sent to the client and the client will not be able to send cookie to the server.
app.use(cookieParser());

//Middlewares used to parse the request
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Morgan is used to log the requests
app.use(morgan("dev"));

app.get("/home", WrapAsync(async (req, res) => {
  const featuredDestinations = await Listing.find().limit(6);

  res.status(200).json({
    success: true,
    listing: featuredDestinations,
    listings: featuredDestinations,
  });
}));

app.use("/listings", listingRoutes);
app.use("/listings/:id", reviewRoutes);
app.use("/users",userRouter);
app.use("/admin",adminRouter);

app.use(
  (err, req, res, next) => {
    res.status(err.statusCode || 500).json({
      success: false,
      message: err.message,
    });
  }
);

mongoose.connect(
  process.env.MONGO_URI
);

app.listen(3000, () => {
  console.log(
    "Server Running on port 3000"
  );
});
