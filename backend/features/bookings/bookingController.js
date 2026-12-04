import mongoose from "mongoose";
import Booking from "./bookingModel.js";
import Listing from "../listings/listingModel.js";

function startOfDayUTC(dateInput) {
  const date = new Date(dateInput);
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  );
}

export async function createBooking(req, res) {
  const { id } = req.params;
  const { checkIn, checkOut, rooms, guests, specialRequests } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid listing ID.",
    });
  }

  const checkInDate = startOfDayUTC(checkIn);
  const checkOutDate = startOfDayUTC(checkOut);

  const now = new Date();
  const todayUTC = new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  );

  if (checkInDate < todayUTC) {
    return res.status(400).json({
      success: false,
      message: "Check-in date cannot be in the past.",
    });
  }

  const nights = Math.round(
    (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)
  );
  if (nights < 1) {
    return res.status(400).json({
      success: false,
      message: "Stay must be at least 1 night.",
    });
  }

  const listing = await Listing.findById(id)
    .select("price maxGuests owner title location country image")
    .lean();

  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found.",
    });
  }

  const maxAllowedGuests = (listing.maxGuests || 2) * rooms;
  if (guests > maxAllowedGuests) {
    return res.status(400).json({
      success: false,
      message: `Maximum ${maxAllowedGuests} guest(s) allowed for ${rooms} room(s) (up to ${
        listing.maxGuests || 2
      } per room).`,
    });
  }

  // Index-backed check for overlapping confirmed reservations
  const conflictingBooking = await Booking.findOne({
    listing: id,
    status: "confirmed",
    checkIn: { $lt: checkOutDate },
    checkOut: { $gt: checkInDate },
  })
    .select("_id")
    .lean();

  if (conflictingBooking) {
    return res.status(409).json({
      success: false,
      message:
        "Selected dates overlap with an existing reservation. Please choose different dates.",
    });
  }

  const totalPrice = listing.price * nights * rooms;

  const booking = await Booking.create({
    listing: listing._id,
    user: req.user.id,
    host: listing.owner,
    checkIn: checkInDate,
    checkOut: checkOutDate,
    nights,
    rooms,
    guests,
    specialRequests: specialRequests || "",
    pricePerNight: listing.price,
    totalPrice,
    status: "confirmed",
  });

  const bookingResponse = {
    ...(typeof booking.toObject === "function" ? booking.toObject() : booking),
    listing: {
      _id: listing._id,
      title: listing.title,
      location: listing.location,
      country: listing.country,
      image: listing.image,
      price: listing.price,
    },
  };

  return res.status(201).json({
    success: true,
    message: "Reservation confirmed! Enjoy your stay.",
    booking: bookingResponse,
  });
}

export async function getListingBookedDates(req, res) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid listing ID.",
    });
  }

  const now = new Date();
  const todayUTC = new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  );

  const bookings = await Booking.find({
    listing: id,
    status: "confirmed",
    checkOut: { $gt: todayUTC },
  })
    .select("checkIn checkOut")
    .sort({ checkIn: 1 })
    .lean();

  return res.status(200).json({
    success: true,
    bookedDates: bookings,
  });
}

export async function getMyBookings(req, res) {
  const bookings = await Booking.find({ user: req.user.id })
    .populate("listing", "title location country image price")
    .populate("host", "name email avatar")
    .sort({ createdAt: -1 })
    .lean();

  return res.status(200).json({
    success: true,
    bookings,
  });
}

export async function cancelBooking(req, res) {
  const { bookingId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(bookingId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid booking ID.",
    });
  }

  const booking = await Booking.findById(bookingId);
  if (!booking) {
    return res.status(404).json({
      success: false,
      message: "Booking not found.",
    });
  }

  const isGuest = booking.user.toString() === req.user.id;
  const isHost = booking.host.toString() === req.user.id;

  if (!isGuest && !isHost) {
    return res.status(403).json({
      success: false,
      message: "You are not authorized to cancel this booking.",
    });
  }

  if (booking.status === "cancelled") {
    return res.status(400).json({
      success: false,
      message: "This booking is already cancelled.",
    });
  }

  booking.status = "cancelled";
  await booking.save();

  return res.status(200).json({
    success: true,
    message: "Booking cancelled successfully.",
    booking,
  });
}
