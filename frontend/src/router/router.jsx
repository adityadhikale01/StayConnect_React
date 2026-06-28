import {createBrowserRouter,RouterProvider,} from "react-router-dom";

import Layout from "../components/Layout/Layout.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import LoginPage from "../pages/LoginPage";
import Profilepage from "../pages/Profilepage.jsx";
import LandingPage from "../pages/LandingPage.jsx";
import AllListings from "../pages/AllListings.jsx";
import NewListing from "../pages/NewListings.jsx";
import ListingDetails from "../pages/ListingDetails.jsx";

import { registerAction } from "../FormActions/registerAction.jsx";
import { loginAction } from "../FormActions/loginAction.jsx";
import { ProfiledataLoader } from "../loaders/ProfiledataLoader.jsx"; 
import { AllListingsLoader } from "../loaders/AllListingsLoader.jsx";
import { createListingAction } from "../FormActions/createListingAction.jsx";
import { listingDetailsLoader } from "../loaders/ListingDetailLoader.jsx";

const router = createBrowserRouter([
 {
    path:"/",
    element:<Layout/>,
    children:[
      {
         index:true,
         element:<LandingPage/>,
         
      },
      {
    path: "register",
    element: <RegisterPage />,
    action: registerAction,
  },
   {
    path: "login",
    element: <LoginPage />,
    action: loginAction,
  },
  {
    path:"profile",
    element:<Profilepage/>,
    loader: ProfiledataLoader,
  },
  {
    path:"listings",
    element:<AllListings/>,
    loader:AllListingsLoader
  },{
    path:"listings/new",
    element:<NewListing/>,
    action:createListingAction,
  },
   {
    path: "listings/:id",
    element: <ListingDetails />,
    loader:listingDetailsLoader
      },
  {
    path:"*",
    element:<div>404</div>
  }
    ]
 }
 
  
]);
export default router;