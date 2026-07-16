import ListingForm from "../../components/Listing/ListingForm/ListingForm.jsx";
import {useActionData} from "react-router-dom";
import ErrorBlock from "../../components/errorBlock/ErrorBlock.jsx";

export default function NewListings() {
    const actionData = useActionData();
    console.log("actionData:", actionData);


    return (
        <div>   
            <ErrorBlock errors={actionData?.errors} messageToShow={actionData?.message} />
            
            <ListingForm method="post"  submitText="Add Listing" />
        </div>
    );
}