import Listing from "./listingModel.js";
import mongoose from "mongoose";
import {cloudinary} from "../../config/cloudinary.config.js";
import listingReviewsStats from "../../utils/listingReviewsStats.js";
import { geocode } from "../../utils/geoCodeing.js";

 async function getAllListings(req, res) {
      //Using .lean() returns plain JavaScript objects, so you can freely add new properties like averageRateing
        const listings = await Listing.find().populate("reviews").lean();
        if(!listings) {
            return res.status(404).json({
                success: false,
                message: "No listings found",
            });
        }
        console.log("listings", listings);
        listings.forEach((listing) => {
            const averageRateing = listingReviewsStats(listing);
            console.log("avgRateing", averageRateing);
            listing.averageRateing = averageRateing;
        });
        console.log("listings", listings);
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

    console.log("Inside create listing function!");
    const coordinates = await geocode(req.body.location);
    if(!coordinates) {
        return res.status(400).json({
            success: false,
            message: "Invalid location",
        });
    }
    console.log("coordinates", coordinates);
    const listing = await Listing.create({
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
              coordinates: [
                coordinates.longitude,
                coordinates.latitude,
              ],
            },
          });
    console.log( "Created listing:", listing);
    res.status(201).json({
        success: true,
        message: "Listing created successfully",
        listing,
    });
    console.log("Listing created successfully");
}

async function getListings(req, res) {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid listing id",
        });
    }

    const listing = await Listing.findById(id)
        .populate("owner", "-password")
        .populate({
            path: "reviews",
            populate: {
                path: "user",
            },
        });

    if (!listing) {
        return res.status(404).json({
            success: false,
            message: "Listing not found",
        });
    }

    res.json({
        success: true,
        listing,
    });
}

// async function updateListing(req,res){
//     const {
//     title,
//     description,
//     price,
//     location,
//     country,
//     category,
//     maxGuests,
    
//     features,
//     owner
//     } = req.body;
//     if (req.file) {
//             updateData.image = [
//                 {
//                 url: req.file.path,
//                 filename: req.file.filename,
//                 },
//             ];
// }
//     console.log(req.body);
//     console.log("User ID from request:", req.user.id);
//     console.log("Inside update listing function!");

//     const listing = await Listing.findByIdAndUpdate(req.params.id, {
//         title,
//         description,
//         image,
//         price,
//         location,
//         country,
//         category,
//         maxGuests,
//         features,
//         owner
//     }, { new: true });

//     if (!listing) {
//         return res.status(400).json({
//             success: false,
//             message: "Listing not found",
//         });
//     }
//     console.log("Updated listing:", listing);

//     res.status(201).json({
//         success: true,
//         listing,
//         message: "Listing updated successfully",
//         ListingId: listing._id,
//     });
// }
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

  if (req.file) {
    updateData.image = [
      {
        url: req.file.path,
        filename: req.file.filename,
      },
    ];
  }

  const listing = await Listing.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found",
    });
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

  const listing = await Listing.findById(id);

  if (!listing) {
    return res.status(404).json({
      success: false,
      message: "Listing not found",
    });
  }

  const publicId = listing.image?.[0]?.filename;

  if (publicId) {
    await cloudinary.uploader.destroy(publicId);
  }

  await Listing.findByIdAndDelete(id);

  return res.status(200).json({
    success: true,
    message: "Listing deleted successfully",
  });
}

export {getAllListings,createListing,getListings,updateListing,deleteListing};
