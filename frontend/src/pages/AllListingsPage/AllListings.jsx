import ListingCard from "../../components/cards/ListingCard/ListingCard.jsx";
import "./AllListings.css";
import FilterBar from "../../components/Listing/filter/FilterBar.jsx";

import { useLoaderData,useNavigation } from "react-router-dom";

export default function AllListings() {
    const { listings, filters } = useLoaderData();
    const navigation = useNavigation();
    console.log(navigation.state);
    if (navigation.state === "loading") {
        return <p>Loading...</p>;
    }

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