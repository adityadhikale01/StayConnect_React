import Listing from "./listingModel.js";
import User from "../user/users.js";
import mongoose from "mongoose";


 async function getAllListings(req, res) {

        const listings = await Listing.find();
        if(!listings) {
            return res.status(404).json({
                success: false,
                message: "No listings found",
            });
        }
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
    image,
    price,
    location,
    country,
    category,
    maxGuests,
    features,
    owner
    } = req.body;
    console.log("User ID from request:", req.user.id);
    console.log("Inside create listing function!");
    const listing = await Listing.create({
        title,
        description,
        image,
        price,
        location,
        country,
        category,
        maxGuests,
        features,
        owner
    });

    console.log(req.body);
    res.status(201).json({
        success: true,
        listing,
        message: "Listing created successfully",
        ListingId: listing._id,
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

async function updateListing(){

}
async function deleteListing(){

}

export {getAllListings,createListing,getListings,updateListing,deleteListing};