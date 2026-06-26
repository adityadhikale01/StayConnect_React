import { useLoaderData } from "react-router-dom";
import ListingCard from "../components/cards/ListingCard";
import "./AllListings.css";
import FilterBar from "../components/filter/FilterBar";
export default function AllListings() {

    const listings = useLoaderData();

    return (
    <>
     <FilterBar /> 
    <section className="listing-grid">
      {listings.map((listing, index) => (
        <ListingCard
          key={index}
          listing={listing}
        />
      ))}
     </section>
    </>
    );
}