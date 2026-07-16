import Review from "../reviews/reviewModel.js";
import Listing from "../listings/listingModel.js";

 async function createReview(req, res) {
  const { rating, comment } = req.body;
  const { id } = req.params;
    console.log("till here");
    console.log(id);
  const review = await Review.create({
    rating,
    comment,
    listing: id,
    user: req.user.id,
  });
  console.log(req.user.id);

  const listing = await Listing.findById(id);
  console.log("review created", review);
  listing.reviews.push(review._id);

  const updatedListing =  await listing.save();
 

  res.status(201).json({
    success: true,
    message: "Review created successfully",
    updatedListing,
  });
}

async function deleteReview(req, res) {
  const { reviewId } = req.params;
  console.log("reach here");
  await Listing.findByIdAndUpdate(req.params.id, {
    $pull: {
      reviews: reviewId,
    },
  })
  await Review.findByIdAndDelete(reviewId);
 
  res.status(200).json({
    success: true,
    message: "Review deleted successfully",
  });
}


export {createReview,deleteReview};