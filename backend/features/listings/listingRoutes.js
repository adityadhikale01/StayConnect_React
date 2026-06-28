import express from "express";
import {getAllListings,createListing,getListings} from "./listingController.js";
import authMiddleware from "../../middleware/authMiddleware.js";
import WrapAsync from "../../utils/WrapAsync.js";

const router = express.Router();

router.get("/",WrapAsync( getAllListings));
router.post("/",authMiddleware,WrapAsync( createListing));
router.get("/:id",WrapAsync( getListings));
export default router;