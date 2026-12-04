import express from "express";
import authMiddleware from "../../middleware/authMiddleware.js";
import { WrapAsync } from "../../utils/WrapAsync.js";
import { validateBooking } from "./validateBooking.js";
import {
  createBooking,
  getListingBookedDates,
  getMyBookings,
  cancelBooking,
} from "./bookingController.js";

export const listingBookingRouter = express.Router({ mergeParams: true });

listingBookingRouter.get("/", WrapAsync(getListingBookedDates));
listingBookingRouter.post(
  "/",
  authMiddleware,
  validateBooking,
  WrapAsync(createBooking)
);

export const bookingRouter = express.Router();

bookingRouter.get("/my", authMiddleware, WrapAsync(getMyBookings));
bookingRouter.patch("/:bookingId/cancel", authMiddleware, WrapAsync(cancelBooking));
