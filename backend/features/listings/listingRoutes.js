import express from "express";
import {getAllListings,createListing,getListings,updateListing,deleteListing} from "./listingController.js";
import authMiddleware from "../../middleware/authMiddleware.js";
import {WrapAsync} from "../../utils/WrapAsync.js";
import {isListingOwner} from "./isListingOwner.js";

import {validateListing} from "./validateListing.js";


const router = express.Router();

router.get("/",WrapAsync( getAllListings));
router.post("/",authMiddleware,validateListing,WrapAsync( createListing));
router.get("/:id",WrapAsync( getListings));

router.put(
  "/:id",
  authMiddleware,
  validateListing,
  isListingOwner,
  WrapAsync(updateListing)
);
router.delete(
  "/:id",
  authMiddleware,
  
  isListingOwner,

  WrapAsync(deleteListing)
);
export default router;