import AllListings from "../../pages/AllListingsPage/AllListings.jsx";
import NewListing from "../../pages/NewListing/NewListings.jsx";
import ListingDetails from "../../pages/ListingDetailPage/ListingDetails.jsx";

import { AllListingsLoader } from "../../loaders/AllListingsLoader.jsx";
import { listingDetailsLoader } from "../../loaders/ListingDetailLoader.jsx";

import { createListingAction } from "../../actions/createListingAction.jsx";
import { reviewAction } from "../../actions/createReviewAction.jsx";

export const listingRoutes = [
  {
    path: "listings",
    element: <AllListings />,
    loader: AllListingsLoader,
  },
  {
    path: "listings/new",
    element: <NewListing />,
    action: createListingAction,
  },
  {
    path: "listings/:id",
    element: <ListingDetails />,
    loader: listingDetailsLoader,
    action: reviewAction,
  },
];