import AllListings from "../../pages/AllListingsPage/AllListings.jsx";
import NewListing from "../../pages/NewListing/NewListings.jsx";
import ListingDetails from "../../pages/ListingDetailPage/ListingDetails.jsx";

import { AllListingsLoader } from "../../loaders/AllListingsLoader.jsx";
import { listingDetailsLoader } from "../../loaders/ListingDetailLoader.jsx";

import { createListingAction } from "../../actions/createListingAction.jsx";
import { reviewAction } from "../../actions/createReviewAction.jsx";
import ProtectedRoute from "../../auth/ProtectedRoute.jsx";

export const listingRoutes = [
  {
    path: "listings",
    element: <AllListings />,
    loader: AllListingsLoader,
  },
  {
    path: "listings/new",
    element: (
      <ProtectedRoute>
        <NewListing />
      </ProtectedRoute>
    ),
    action: createListingAction,
  },
  {
    path: "listings/:id",
    element: (
      <ProtectedRoute>
        <ListingDetails />
      </ProtectedRoute>
      ),
    loader: listingDetailsLoader,
    action: reviewAction,
  },
];