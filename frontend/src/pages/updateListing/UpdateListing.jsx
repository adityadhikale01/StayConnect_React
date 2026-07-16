import ListingForm from "../../components/Listing/ListingForm/ListingForm.jsx";
import {useActionData} from "react-router-dom";
import ErrorBlock from "../../components/errorBlock/ErrorBlock.jsx";
import { useMatches } from "react-router-dom";
export default function UpdateListings() {
     const matches = useMatches();
     console.log("matches", matches);
    const listing=matches[1].data;
    console.log("listing", listing);

    const actionData = useActionData();
    console.log("actionData:", actionData);


    return (
        <div>   
            <ErrorBlock errors={actionData?.errors} messageToShow={actionData?.message} />
            
            <ListingForm method="post" listing={listing}  submitText="Update Listing" />
        </div>
    );
}