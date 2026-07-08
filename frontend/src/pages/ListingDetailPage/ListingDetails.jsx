import ListingHeader from "../../components/Listing/ListingHeader/ListingHeader.jsx";
import ListingImageBar from "../../components/Listing/ListingsImageBar/ListingImageBar.jsx";
import HostCard from "../../components/cards/HostCard/HostCard.jsx";
import BookingCard from "../../components/cards/BookingCard/BookingCard.jsx";

import ReviewCard from "../../components/Review/ReviewCard.jsx";
import ReviewBox from "../../components/Review/ReviewForm.jsx";
import "./ListingDetails.css";

import { useLoaderData } from "react-router-dom";
import { useSubmit } from "react-router-dom";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { Link } from "react-router-dom";
import EditRoundedIcon from "@mui/icons-material/EditRounded";

import { useAuth } from "../../auth/useAuth.jsx";



export default function ListingsDetail() {
   
    const { login, currentUser } = useAuth();
    const listing = useLoaderData();

    if (!listing) {
      return <div>Loading listing...</div>;
    }

    const { title, description, image, price, location, country, category, features, rating, reviewCount } = listing;
    const reviews = listing.reviews || [];
    const ownerId = listing.owner?._id || listing.owner;
    const isListingOwner = currentUser?.id && ownerId && ownerId.toString() === currentUser.id;

    console.log(listing);
    console.log(reviews);
     const submit = useSubmit();

  function handleDelete(reviewId) {
    if (!window.confirm("Are you sure you want to delete this review?")) {
      return;
    }

    submit(
      {},
      {
        method: "delete",
        action: `/reviews/${reviewId}/delete`,
      }
    );
  }

    return (
      
<div className="listing-details-page">

    <ListingHeader
     title={title}
    rating={rating}
    reviews={reviewCount}
    location={location}
    country={country}
    />
    <ListingImageBar image={image} title={title}/>

   {isListingOwner && 
   (
    <div className="listing-actions">
     
        
        <Link
          to={`/listings/${listing._id}/edit`}
          className="edit-listing-btn"
        >
          <EditRoundedIcon fontSize="small" />
          Edit Listing
        </Link>

        <button
          className="delete-listing-btn"
          onClick={handleDelete}
        >
        <DeleteOutlineRoundedIcon fontSize="small" />
        Delete Listing
      </button>  
      </div>
      )}
     

      <div className="listings-details-content">

        <div className="listings-details-left">

    <HostCard
    hostName="Jown Snow"
    hostImage="https://images.unsplash.com/photo-1500648767791-00dcc994a43d?w=300"
    yearsHosting={5}
    rating={4.98}
    reviews={248}
    description="Welcome! I've been hosting travelers from around the world for over five years. My goal is to make every guest feel at home by providing a clean, comfortable, and memorable stay. Feel free to reach out if you have any questions before booking."

/>  

        </div>
        <div className="listings-details-right">

        <BookingCard price={180} />

        </div>
      </div>

      <ReviewBox />
      <div className="reviews-grid">
        <div className="reviews-container">
          {reviews.length === 0 ? (
            <p>No reviews yet.</p>
          ) : (
            reviews.map((review) => (
            <ReviewCard
          key={review._id}
          userName={review.user?.name || "Anonymous"}
          profileImage="https://randomuser.me/api/portraits/women/65.jpg"
          rating={review.rating}
          comment={review.comment}
          onDelete={() => handleDelete(review._id)}
        />
            ))
          )}
        </div>
      </div>

</div>
    );
}