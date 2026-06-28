import Listing from "./listingModel.js";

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
    
    console.log(req.body);
    const listing = await Listing.create(req.body);
    res.status(201).json({
        success: true,
        listing,
    });
}
async function getListings(req, res) {

    const listing = await Listing.findById(req.params.id);
    if(!listing) {
        return res.status(404).json({
            success: false,
            message: "No listing found",
        });
    }
    res.status(200).json({
        success: true,
        listing,
    });
}
export {getAllListings,createListing,getListings};