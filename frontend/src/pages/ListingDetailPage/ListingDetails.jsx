import ListingHeader from "../../components/Listing/ListingHeader/ListingHeader.jsx";
import ListingImageBar from "../../components/Listing/ListingsImageBar/ListingImageBar.jsx";
import HostCard from "../../components/cards/HostCard/HostCard.jsx";
import BookingCard from "../../components/cards/BookingCard/BookingCard.jsx";

import ReviewCard from "../../components/Review/ReviewCard.jsx";
import ReviewBox from "../../components/Review/ReviewForm.jsx";
import "./ListingDetails.css";

import { useLoaderData,useRouteLoaderData,useNavigate,Link,useSubmit} from "react-router-dom";

import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";

import { useAuth } from "../../auth/useAuth.jsx";
import ErrorBlock from "../../components/errorBlock/ErrorBlock.jsx";
import { fetchWithAuth } from "../../auth/fetchWithAuth.jsx";
import AminitiesSection from "../../components/Listing/aminities/AminitiesSection.jsx";
import ListingMap from "../../components/map/Map.jsx";

export default function ListingsDetail() {
    const listing = useRouteLoaderData("listing-details");
    //const listing = useLoaderData(); we dont use this because we want to use useRouteLoaderData accessing it from index route
    const { login, currentUser } = useAuth();
    const { title, description, image, price, location, country, category, features } = listing;
    const reviews = listing.reviews || [];
    const ownerId = listing.owner?._id || listing.owner;
    const owner= listing.owner || {};
    let isListingOwner = false;
    // Check if the current user is the owner of the listing
      if(currentUser && ownerId && currentUser._id === ownerId) {
        isListingOwner = true;
      }
  
   const avgRateing = reviews.length > 0 ? (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1) : 0;
   const reviewCount = reviews.length;
   const submit = useSubmit();

      function handleDelete(reviewId) {
        if (!window.confirm("Are you sure you want to delete this review?")) {
          return;
        }

        submit(
          {},
          {
            method: "delete",
            action: `/listings/${listing._id}/reviews/${reviewId}/delete`,
          }
        );
      }
    let message;
    const navigate = useNavigate();  
    async  function handleListingDelete() {
      try{
        if (!window.confirm("Are you sure you want to delete this listing?")) {
          return;
        }
        console.log("listing._id", listing._id);
        const API_URL = import.meta.env.VITE_API_URL;
        const response =await fetchWithAuth(`${API_URL}/listings/${listing._id}`, {
          method: "DELETE",
        });
        console.log(response);
          console.log("1");
        if (response.ok) {
          console.log("ok");
              navigate("/profile");
        }
        console.log("2");
        if (!response.ok) {
        message=response.message;
        }          
      }catch(error){
        throw new error(error);

      }
    }

    return (
            <>
            <ErrorBlock errors={listing?.errors} messageToShow={message} />
            <div className="listing-details-page">
              <div className="listing-details-page-hero">
                <ListingHeader
                title={title}
                rating={avgRateing}
                reviews={reviewCount}
                location={location}
                country={country}
                />
                <ListingImageBar image={image[0].url} title={title}/>
              </div>
              {isListingOwner && 
              (
                <div className="listing-detail-actions s">
                
                    
                    <Link
                      to={`/listings/${listing._id}/edit`}
                      className="edit-listing-btn"
                    >
                      <EditRoundedIcon fontSize="small" />
                      Edit Listing
                    </Link>

                    <button
                      className="delete-listing-btn"
                      onClick={handleListingDelete}
                    >
                    <DeleteOutlineRoundedIcon fontSize="small" />
                    Delete Listing
                  </button>  
                  </div>
                  )}
                

                  <div className="listings-details-content">

                <div className="listings-details-left">

                <HostCard
                hostName={owner.name || "John Doe"}
                hostImage="https://images.unsplash.com/photo-1500648767791-00dcc994a43d?w=300"
                yearsHosting={5}
                rating={4.98}
                reviews={248}
                description="Welcome! I've been hosting travelers from around the world for over five years. My goal is to make every guest feel at home by providing a clean, comfortable, and memorable stay. Feel free to reach out if you have any questions before booking."

            />  

            <div className="listing-description">
                <h2>Description</h2>
                <p>{description}</p>
            </div>

            <AminitiesSection features={features} />
                    </div>
                    <div className="listings-details-right">

                    <BookingCard price={listing.price} listingId={listing._id} />

                    </div>
                  </div>

                  <ReviewBox id={listing._id} />
                  <h2>Reviews ({reviews.length})</h2>
                  <div className="reviews-grid">
                    <div className="reviews-container">
                      {reviews.length === 0 ? (
                        <p>No reviews yet.</p>
                      ) : (
                        reviews.map((review) => (
                      <ReviewCard
                            review={review} 
                            key={review._id}
                            onDelete={() => handleDelete(review._id)}
                    />
                        ))
                      )}
                    </div>
                  </div>
                  <h3>Where you'll be</h3>
                  <ListingMap listing={listing} />

            </div>
            </>
    );
}