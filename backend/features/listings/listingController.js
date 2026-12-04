import Listing from "./listingModel.js";
import Booking from "../bookings/bookingModel.js";
import mongoose from "mongoose";
import { deleteCloudinaryImage } from "../../config/cloudinary.config.js";
import listingReviewsStats from "../../utils/listingReviewsStats.js";
import { geocode } from "../../utils/geoCodeing.js";

async function getAllListings(req, res) {
  // Using .lean() returns plain JavaScript objects, so we can attach averageRateing efficiently
  const listings = await Listing.find()
    .select(
      "title price location country category maxGuests image reviews createdAt"
    )
    .populate("reviews", "rating")
    .lean();

  listings.forEach((listing) => {
    listing.averageRateing = listingReviewsStats(listing);
  });

  res.status(200).json({
    success: true,
    count: listings.length,
    listings,
  });
}

async function createListing(req, res) {
  const {
    title,
    description,
    price,
    location,
    country,
    category,
    maxGuests,
    features,
    owner,
  } = req.body;

  let coordinates;
  try {
    coordinates = await geocode(location);
  } catch (err) {
    await deleteCloudinaryImage(req.file?.filename);
    throw err;
  }

  if (!coordinates) {
    await deleteCloudinaryImage(req.file?.filename);
    return res.status(400).json({
      success: false,
      message:
        "Could not find coordinates for that location. Please provide a valid city or address.",
    });
  }

  let listing;
  try {
    listing = await Listing.create({
      title,
      description,
      image: [
        {
          url: req.file.path,
          filename: req.file.filename,
        },
      ],
      price,
      location,
      country,
      category,
      maxGuests,
      features,
      owner,
      geometry: {
        type: "Point",
        coordinates: [coordinates.longitude, coordinates.latitude],
      },
    });
  } catch (err) {
    await deleteCloudinaryImage(req.file?.filename);
    throw err;
  }

  return res.status(201).json({
    success: true,
    message: "Listing created successfully",
    listing,
  });
}

async function getListings(req, res) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid listing id",
    });
  }

  const now = new Date();
  const todayUTC = new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  );

  const [listing, bookedDates] = await Promise.all([
    Listing.findById(id)
      .populate("owner", "-password")
      .populate({
        path: "reviews",
        populate: {
          path: "user",
          select: "-password",
        },
      })
      .lean(),
    Booking.find({
      listing: id,
      status: "confirmed",
      checkOut: { $gt: todayUTC },
    })
      .select("checkIn checkOut")
      .sort({ checkIn: 1 })
      .lean(),
  ]);

  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found",
    });
  }

  return res.json({
    success: true,
    listing,
    bookedDates,
  });
}

async function updateListing(req, res) {
  const {
    title,
    description,
    price,
    location,
    country,
    category,
    maxGuests,
    features,
  } = req.body;

  const updateData = {
    title,
    description,
    price,
    location,
    country,
    category,
    maxGuests,
    features,
  };

  const oldImageFilename = req.listing?.image?.[0]?.filename;

  if (req.file) {
    updateData.image = [
      {
        url: req.file.path,
        filename: req.file.filename,
      },
    ];
  }

  if (req.listing && location && location !== req.listing.location) {
    let coordinates;
    try {
      coordinates = await geocode(location);
    } catch (err) {
      await deleteCloudinaryImage(req.file?.filename);
      throw err;
    }

    if (!coordinates) {
      await deleteCloudinaryImage(req.file?.filename);
      return res.status(400).json({
        success: false,
        message:
          "Could not find coordinates for the updated location. Please provide a valid city or address.",
      });
    }

    updateData.geometry = {
      type: "Point",
      coordinates: [coordinates.longitude, coordinates.latitude],
    };
  }

  let listing;
  try {
    listing = await Listing.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });
  } catch (err) {
    await deleteCloudinaryImage(req.file?.filename);
    throw err;
  }

  if (!listing) {
    await deleteCloudinaryImage(req.file?.filename);
    return res.status(404).json({
      success: false,
      message: "Listing not found",
    });
  }

  if (req.file && oldImageFilename && oldImageFilename !== req.file.filename) {
    await deleteCloudinaryImage(oldImageFilename);
  }

  return res.status(200).json({
    success: true,
    listing,
    message: "Listing updated successfully",
    ListingId: listing._id,
  });
}

async function deleteListing(req, res) {
  const { id } = req.params;

  const listing = req.listing || (await Listing.findById(id));

  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found",
    });
  }

  const publicId = listing.image?.[0]?.filename;
  await deleteCloudinaryImage(publicId);

  await Listing.findByIdAndDelete(id);

  return res.status(200).json({
    success: true,
    message: "Listing deleted successfully",
  });
}

export { getAllListings, createListing, getListings, updateListing, deleteListing };
