import { useLoaderData } from "react-router-dom";
import ListingCard from "../components/cards/ListingCard";
import "./AllListings.css";
import FilterBar from "../components/filter/FilterBar";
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