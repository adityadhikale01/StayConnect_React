import ListingForm from "../../components/Listing/ListingForm/ListingForm.jsx";
import {useActionData} from "react-router-dom";
export default function NewListings() {
    const actionData = useActionData();
    console.log("actionData:", actionData);

    return (
        <div><ListingForm method="post" submitText="Add Listing" /></div>
    );
}