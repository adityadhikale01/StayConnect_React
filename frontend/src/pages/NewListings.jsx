import ListingForm from "../components/ListingForm/ListingForm";
export default function NewListings() {
    return (
        <div><ListingForm method="post" submitText="Add Listing" /></div>
    );
}