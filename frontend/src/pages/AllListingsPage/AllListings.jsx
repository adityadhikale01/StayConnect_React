import ListingCard from "../../components/cards/ListingCard/ListingCard.jsx";
import "./AllListings.css";
import FilterBar from "../../components/Listing/filter/FilterBar.jsx";

import { useLoaderData } from "react-router-dom";

export default function AllListings() {
    const { listings, filters } = useLoaderData();

    return (
    <>
     <FilterBar /> 
    <section className="listing-grid">
     { listings.map((listing) => (
    <ListingCard
        key={listing._id}
        listing={listing}
    />
      ))}
     </section>
    </>
    );
}