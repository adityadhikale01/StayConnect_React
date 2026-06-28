import ListingHeader from "../components/ListingHeader.jsx/ListingHeader"
import ListingImageBar from "../components/ListingsImageBar/ListingImageBar";
import HostCard from "../components/cards/HostCard";
import BookingCard from "../components/cards/BookingCard";

import ReviewCard from "../components/cards/ReviewCard";
import "./ListingDetails.css";
import { useLoaderData } from "react-router-dom";
export default function ListingsDetail() {

    const listing = useLoaderData();
    const { title, description, image, price, location, country, category, features ,rating,reviewCount} = listing;
    console.log(listing);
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

       <div className="listings-details-content">

        <div className="listings-details-left">

    <HostCard
  hostName="John Anderson"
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

        <div className="reviews-grid">
               <ReviewCard
    userName="Sarah Johnson"
    profileImage="https://randomuser.me/api/portraits/women/65.jpg"
    rating={4.9}
    comment="Amazing stay! The room was spotless, the host was very friendly, and the location was perfect. Highly recommended."
/>

<ReviewCard
    userName="David Smith"
    profileImage="https://randomuser.me/api/portraits/men/42.jpg"
    rating={4.7}
    comment="Comfortable rooms with great amenities. Would definitely book again."
/>
        </div>

</div>
    );
}