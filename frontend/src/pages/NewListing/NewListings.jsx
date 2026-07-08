import ListingForm from "../../components/Listing/ListingForm/ListingForm.jsx";
export default function NewListings() {
    return (
        <div><ListingForm method="post" submitText="Add Listing" /></div>
    );
}