import ListingForm from "../../components/Listing/ListingForm/ListingForm.jsx";
import { useActionData, useRouteLoaderData } from "react-router-dom";
import ErrorBlock from "../../components/errorBlock/ErrorBlock.jsx";

export default function UpdateListings() {
  const listing = useRouteLoaderData("listing-details");
  const actionData = useActionData();

  return (
    <div>
      <ErrorBlock
        errors={actionData?.errors}
        messageToShow={actionData?.message}
      />

      <ListingForm
        method="post"
        listing={listing}
        submitText="Update Listing"
      />
    </div>
  );
}
